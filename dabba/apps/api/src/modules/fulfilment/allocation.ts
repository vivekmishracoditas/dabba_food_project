/**
 * BE-013 — nightly box allocation. architecture.md §5.
 *
 * The central design choice: a cook's declared capacity is the capacity of
 * one arc in a flow network. COOK-3 — never allocate a cook more than they
 * said they could cook — therefore holds because the graph cannot express a
 * violation, not because some later check remembers to look. The same is true
 * of allergens and service radius: an unsafe or undeliverable pairing has no
 * arc, so it cannot be chosen at any price.
 *
 * What remains is preference, and preference is cost: continuity with
 * yesterday's cook is cheap, distance is dear.
 */
import { MinCostFlow } from "./min-cost-flow.js";

export interface Point {
  readonly latitude: number;
  readonly longitude: number;
}

export interface Cook {
  readonly id: string;
  /** COOK-2: boxes the cook has said they can produce. */
  readonly declaredCapacity: number;
  /** COOK-12: the cook sets their own radius. */
  readonly serviceRadiusMetres: number;
  readonly kitchen: Point;
  /** Diets this cook's menu can serve tomorrow. */
  readonly diets: ReadonlySet<string>;
  /** Allergens present in tomorrow's menu. An unsafe pairing gets no arc. */
  readonly allergensPresent: ReadonlySet<string>;
  readonly available: boolean;
}

export interface BoxDemand {
  readonly id: string;
  readonly customerId: string;
  readonly deliverTo: Point;
  /** D-17: diet is a property of the box, not the subscription. */
  readonly diet: string;
  /** CUST-17: allergens this box must not contain. */
  readonly avoidAllergens: ReadonlySet<string>;
  /**
   * Yesterday's cook, if any. Continuity is preferred, never required.
   *
   * Explicitly `| undefined`: this arrives from a nullable database column,
   * so under exactOptionalPropertyTypes it is a field that may be present and
   * undefined, not merely absent.
   */
  readonly previousCookId?: string | undefined;
  /**
   * A cook the customer asked for (D-23). Honoured wherever capacity, diet
   * and radius allow, and overridden rather than allowed to break the
   * guarantee — the promise is made by the platform, not by the cook.
   */
  readonly preferredCookId?: string | undefined;
}

export interface AllocationOptions {
  /**
   * D-21: allocate at most this fraction of declared capacity, as an exact
   * rational. Headroom absorbs a cook dropping out without breaking the
   * guarantee. 80% is an estimate and needs pilot data to confirm.
   */
  readonly ceilingNumerator: number;
  readonly ceilingDenominator: number;
  /** How strongly to prefer yesterday's cook. Higher means stickier. */
  readonly continuityWeight: number;
  /**
   * How strongly to honour a cook the customer named (D-23). Set above
   * continuityWeight: an explicit ask outranks incidental history, so a
   * customer placed elsewhere while their choice was full is pulled back as
   * soon as room appears.
   */
  readonly preferenceWeight: number;
  /** Cost per kilometre. Higher means tighter routes, less continuity. */
  readonly distanceWeightPerKm: number;
}

export const DEFAULT_ALLOCATION_OPTIONS: AllocationOptions = {
  ceilingNumerator: 80,
  ceilingDenominator: 100,
  continuityWeight: 500,
  preferenceWeight: 800,
  // Both relationship weights dwarf distance on purpose: breaking a cook
  // relationship costs more in churn than a few kilometres cost in fuel.
  // All three are estimates awaiting pilot data (readiness item 3).
  distanceWeightPerKm: 10,
};

export interface Allocation {
  readonly boxId: string;
  readonly cookId: string;
  readonly distanceMetres: number;
  readonly continued: boolean;
  /** The customer asked for this cook and got them. */
  readonly preferred: boolean;
  /**
   * The customer asked for a different cook. The ops console and the
   * customer's app both surface this: an override is always explained, never
   * silent (D-23).
   */
  readonly preferenceOverridden: boolean;
}

export interface AllocationResult {
  readonly assignments: readonly Allocation[];
  /** Boxes no eligible cook had room for. These drive CUST-15 and CUST-16. */
  readonly unassigned: readonly string[];
  /** Boxes allocated per cook, by cook id. */
  readonly load: ReadonlyMap<string, number>;
  /** Effective capacity per cook after the ceiling. */
  readonly effectiveCapacity: ReadonlyMap<string, number>;
  readonly totalCost: number;
}

const EARTH_RADIUS_METRES = 6_371_000;

/** Great-circle distance, rounded to whole metres. */
export function distanceMetres(a: Point, b: Point): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return Math.round(2 * EARTH_RADIUS_METRES * Math.asin(Math.min(1, Math.sqrt(h))));
}

/** Capacity after the D-21 ceiling. Always rounded down. */
export function effectiveCapacityOf(cook: Cook, options: AllocationOptions): number {
  if (!cook.available) return 0;
  return Math.floor(
    (cook.declaredCapacity * options.ceilingNumerator) / options.ceilingDenominator,
  );
}

/**
 * Can this cook serve this box at all? If not, no arc is created, and no cost
 * however attractive can bring the pairing back.
 */
export function isEligible(cook: Cook, box: BoxDemand, options: AllocationOptions): boolean {
  if (!cook.available) return false;
  if (!cook.diets.has(box.diet)) return false;
  for (const allergen of box.avoidAllergens) {
    if (cook.allergensPresent.has(allergen)) return false;
  }
  if (distanceMetres(cook.kitchen, box.deliverTo) > cook.serviceRadiusMetres) return false;
  return effectiveCapacityOf(cook, options) > 0;
}

export function allocate(
  cooks: readonly Cook[],
  boxes: readonly BoxDemand[],
  options: AllocationOptions = DEFAULT_ALLOCATION_OPTIONS,
): AllocationResult {
  // Node layout: 0 = source, 1..C = cooks, C+1..C+B = boxes, last = sink.
  const source = 0;
  const cookNode = (i: number) => 1 + i;
  const boxNode = (j: number) => 1 + cooks.length + j;
  const sink = 1 + cooks.length + boxes.length;

  const flow = new MinCostFlow(sink + 1);
  const effectiveCapacity = new Map<string, number>();

  cooks.forEach((cook, i) => {
    const capacity = effectiveCapacityOf(cook, options);
    effectiveCapacity.set(cook.id, capacity);
    // THE constraint. Capacity lives here and nowhere else.
    flow.addEdge(source, cookNode(i), capacity, 0);
  });

  const arcs: { cookIndex: number; boxIndex: number; metres: number; flowed: () => number }[] = [];

  boxes.forEach((box, j) => {
    flow.addEdge(boxNode(j), sink, 1, 0);
    cooks.forEach((cook, i) => {
      if (!isEligible(cook, box, options)) return;
      const metres = distanceMetres(cook.kitchen, box.deliverTo);
      const distanceCost = Math.round((metres * options.distanceWeightPerKm) / 1000);
      const continuityCost = box.previousCookId === cook.id ? -options.continuityWeight : 0;
      const preferenceCost = box.preferredCookId === cook.id ? -options.preferenceWeight : 0;
      arcs.push({
        cookIndex: i,
        boxIndex: j,
        metres,
        flowed: flow.addEdge(
          cookNode(i),
          boxNode(j),
          1,
          distanceCost + continuityCost + preferenceCost,
        ),
      });
    });
  });

  const { cost } = flow.run(source, sink);

  const assignments: Allocation[] = [];
  const load = new Map<string, number>();
  const assigned = new Set<string>();

  for (const arc of arcs) {
    if (arc.flowed() <= 0) continue;
    const cook = cooks[arc.cookIndex];
    const box = boxes[arc.boxIndex];
    if (cook === undefined || box === undefined) continue;
    assignments.push({
      boxId: box.id,
      cookId: cook.id,
      distanceMetres: arc.metres,
      continued: box.previousCookId === cook.id,
      preferred: box.preferredCookId === cook.id,
      /** True when the customer named a cook and did not get them (D-23). */
      preferenceOverridden: box.preferredCookId !== undefined && box.preferredCookId !== cook.id,
    });
    assigned.add(box.id);
    load.set(cook.id, (load.get(cook.id) ?? 0) + 1);
  }

  return {
    assignments,
    unassigned: boxes.filter((b) => !assigned.has(b.id)).map((b) => b.id),
    load,
    effectiveCapacity,
    totalCost: cost,
  };
}
