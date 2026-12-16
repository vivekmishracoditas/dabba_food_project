/**
 * QA-003 — allocation invariants.
 *
 * COOK-3 and CUST-17 are safety properties: "never over-allocate a cook" and
 * "never send a box containing an allergen the customer must avoid". Examples
 * cannot establish a never. These properties generate thousands of fleets and
 * demand sets and assert the claim over all of them.
 */
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  allocate,
  type BoxDemand,
  type Cook,
  distanceMetres,
  effectiveCapacityOf,
  isEligible,
  DEFAULT_ALLOCATION_OPTIONS as OPTS,
} from "./allocation.js";

const DIETS = ["veg", "jain", "nonveg"];
const ALLERGENS = ["peanut", "dairy", "gluten"];

// A few square kilometres of a city, which is the scale a cook serves.
const point = fc.record({
  latitude: fc.integer({ min: 18_900_000, max: 19_200_000 }).map((n) => n / 1_000_000),
  longitude: fc.integer({ min: 72_750_000, max: 72_950_000 }).map((n) => n / 1_000_000),
});

const cookArb = (id: string): fc.Arbitrary<Cook> =>
  fc.record({
    id: fc.constant(id),
    declaredCapacity: fc.integer({ min: 0, max: 40 }),
    serviceRadiusMetres: fc.integer({ min: 500, max: 12_000 }),
    kitchen: point,
    diets: fc.subarray(DIETS, { minLength: 1 }).map((d) => new Set(d)),
    allergensPresent: fc.subarray(ALLERGENS).map((a) => new Set(a)),
    available: fc.boolean(),
  });

const boxArb = (id: string, cookIds: readonly string[]): fc.Arbitrary<BoxDemand> =>
  fc.record({
    id: fc.constant(id),
    customerId: fc.constant(`cust-${id}`),
    deliverTo: point,
    diet: fc.constantFrom(...DIETS),
    avoidAllergens: fc.subarray(ALLERGENS).map((a) => new Set(a)),
    previousCookId: fc.option(fc.constantFrom(...cookIds), { nil: undefined }),
    preferredCookId: fc.option(fc.constantFrom(...cookIds), { nil: undefined }),
  });

const scenario = fc
  .tuple(fc.integer({ min: 1, max: 6 }), fc.integer({ min: 0, max: 25 }))
  .chain(([cookCount, boxCount]) => {
    const cookIds = Array.from({ length: cookCount }, (_, i) => `cook-${i}`);
    return fc.tuple(
      fc.tuple(...cookIds.map((id) => cookArb(id))),
      fc.tuple(...Array.from({ length: boxCount }, (_, j) => boxArb(`box-${j}`, cookIds))),
    );
  });

describe("COOK-3 — a cook is never given more than they said they could cook", () => {
  it("holds for every fleet and every demand set", () => {
    fc.assert(
      fc.property(scenario, ([cooks, boxes]) => {
        const result = allocate(cooks, boxes, OPTS);
        for (const cook of cooks) {
          const given = result.load.get(cook.id) ?? 0;
          expect(given).toBeLessThanOrEqual(effectiveCapacityOf(cook, OPTS));
          expect(given).toBeLessThanOrEqual(cook.declaredCapacity);
        }
      }),
      { numRuns: 200 },
    );
  });

  it("gives an unavailable cook nothing at all", () => {
    fc.assert(
      fc.property(scenario, ([cooks, boxes]) => {
        const result = allocate(cooks, boxes, OPTS);
        for (const cook of cooks) {
          if (!cook.available) expect(result.load.get(cook.id) ?? 0).toBe(0);
        }
      }),
      { numRuns: 100 },
    );
  });
});

describe("CUST-17 — no allocation ever violates an allergy, a diet, or a radius", () => {
  it("every assignment made is an eligible one", () => {
    fc.assert(
      fc.property(scenario, ([cooks, boxes]) => {
        const result = allocate(cooks, boxes, OPTS);
        for (const a of result.assignments) {
          const cook = cooks.find((c) => c.id === a.cookId);
          const box = boxes.find((b) => b.id === a.boxId);
          expect(cook).toBeDefined();
          expect(box).toBeDefined();
          if (cook === undefined || box === undefined) return;

          expect(cook.diets.has(box.diet)).toBe(true);
          for (const allergen of box.avoidAllergens) {
            expect(cook.allergensPresent.has(allergen)).toBe(false);
          }
          expect(distanceMetres(cook.kitchen, box.deliverTo)).toBeLessThanOrEqual(
            cook.serviceRadiusMetres,
          );
        }
      }),
      { numRuns: 200 },
    );
  });
});

describe("structural soundness", () => {
  it("assigns each box at most once, and accounts for every box", () => {
    fc.assert(
      fc.property(scenario, ([cooks, boxes]) => {
        const result = allocate(cooks, boxes, OPTS);
        const ids = result.assignments.map((a) => a.boxId);
        expect(new Set(ids).size).toBe(ids.length);
        expect(ids.length + result.unassigned.length).toBe(boxes.length);
      }),
      { numRuns: 200 },
    );
  });

  it("leaves a box unassigned only when no eligible cook had room", () => {
    // This is max-flow optimality stated in the language of the business: a
    // customer is waitlisted only because the kitchens are genuinely full.
    fc.assert(
      fc.property(scenario, ([cooks, boxes]) => {
        const result = allocate(cooks, boxes, OPTS);
        for (const boxId of result.unassigned) {
          const box = boxes.find((b) => b.id === boxId);
          if (box === undefined) continue;
          for (const cook of cooks) {
            if (!isEligible(cook, box, OPTS)) continue;
            const used = result.load.get(cook.id) ?? 0;
            expect(used).toBe(effectiveCapacityOf(cook, OPTS));
          }
        }
      }),
      { numRuns: 200 },
    );
  });
});

describe("the D-21 ceiling", () => {
  it("holds back the stated share of declared capacity", () => {
    const cook: Cook = {
      id: "k1",
      declaredCapacity: 50,
      serviceRadiusMetres: 20_000,
      kitchen: { latitude: 19.07, longitude: 72.87 },
      diets: new Set(["veg"]),
      allergensPresent: new Set(),
      available: true,
    };
    expect(effectiveCapacityOf(cook, OPTS)).toBe(40);

    const boxes: BoxDemand[] = Array.from({ length: 50 }, (_, j) => ({
      id: `b${j}`,
      customerId: `c${j}`,
      deliverTo: { latitude: 19.071, longitude: 72.871 },
      diet: "veg",
      avoidAllergens: new Set<string>(),
    }));

    const result = allocate([cook], boxes, OPTS);
    expect(result.assignments.length).toBe(40);
    expect(result.unassigned.length).toBe(10);
  });
});

describe("continuity (CUST-1 soft preference)", () => {
  it("keeps a customer with yesterday's cook when both can serve them", () => {
    const base = {
      serviceRadiusMetres: 20_000,
      kitchen: { latitude: 19.07, longitude: 72.87 },
      diets: new Set(["veg"]),
      allergensPresent: new Set<string>(),
      available: true,
    };
    const cooks: Cook[] = [
      { ...base, id: "k1", declaredCapacity: 10 },
      { ...base, id: "k2", declaredCapacity: 10 },
    ];
    const boxes: BoxDemand[] = [
      {
        id: "b1",
        customerId: "c1",
        deliverTo: { latitude: 19.071, longitude: 72.871 },
        diet: "veg",
        avoidAllergens: new Set(),
        previousCookId: "k2",
      },
    ];
    const result = allocate(cooks, boxes, OPTS);
    expect(result.assignments[0]?.cookId).toBe("k2");
    expect(result.assignments[0]?.continued).toBe(true);
  });

  it("gives up continuity rather than leave a box unfed", () => {
    // Continuity is a preference. The guarantee is not.
    const cooks: Cook[] = [
      {
        id: "k1",
        declaredCapacity: 10,
        serviceRadiusMetres: 20_000,
        kitchen: { latitude: 19.07, longitude: 72.87 },
        diets: new Set(["veg"]),
        allergensPresent: new Set(),
        available: true,
      },
      {
        id: "k2",
        declaredCapacity: 10,
        serviceRadiusMetres: 20_000,
        kitchen: { latitude: 19.07, longitude: 72.87 },
        diets: new Set(["veg"]),
        allergensPresent: new Set(),
        available: false, // dropped out overnight — COOK-6
      },
    ];
    const boxes: BoxDemand[] = [
      {
        id: "b1",
        customerId: "c1",
        deliverTo: { latitude: 19.071, longitude: 72.871 },
        diet: "veg",
        avoidAllergens: new Set(),
        previousCookId: "k2",
      },
    ];
    const result = allocate(cooks, boxes, OPTS);
    expect(result.assignments[0]?.cookId).toBe("k1");
    expect(result.unassigned).toHaveLength(0);
  });
});

describe("D-23 — choice is a preference, the guarantee is the contract", () => {
  const base = {
    serviceRadiusMetres: 20_000,
    kitchen: { latitude: 19.07, longitude: 72.87 },
    diets: new Set(["veg"]),
    allergensPresent: new Set<string>(),
    available: true,
  };
  const deliverTo = { latitude: 19.071, longitude: 72.871 };

  it("gives the customer the cook they named, when that cook has room", () => {
    const cooks: Cook[] = [
      { ...base, id: "k1", declaredCapacity: 10 },
      { ...base, id: "k2", declaredCapacity: 10 },
    ];
    const result = allocate(
      cooks,
      [
        {
          id: "b1",
          customerId: "c1",
          deliverTo,
          diet: "veg",
          avoidAllergens: new Set(),
          preferredCookId: "k2",
        },
      ],
      OPTS,
    );
    expect(result.assignments[0]?.cookId).toBe("k2");
    expect(result.assignments[0]?.preferred).toBe(true);
    expect(result.assignments[0]?.preferenceOverridden).toBe(false);
  });

  it("lets an explicit ask outrank yesterday's cook", () => {
    const cooks: Cook[] = [
      { ...base, id: "k1", declaredCapacity: 10 },
      { ...base, id: "k2", declaredCapacity: 10 },
    ];
    const result = allocate(
      cooks,
      [
        {
          id: "b1",
          customerId: "c1",
          deliverTo,
          diet: "veg",
          avoidAllergens: new Set(),
          previousCookId: "k1",
          preferredCookId: "k2",
        },
      ],
      OPTS,
    );
    expect(result.assignments[0]?.cookId).toBe("k2");
  });

  it("feeds the customer anyway when their cook is unavailable", () => {
    // The whole decision in one test: the promise is the platform's, so a
    // preference yields rather than the guarantee failing.
    const cooks: Cook[] = [
      { ...base, id: "k1", declaredCapacity: 10 },
      { ...base, id: "k2", declaredCapacity: 10, available: false },
    ];
    const result = allocate(
      cooks,
      [
        {
          id: "b1",
          customerId: "c1",
          deliverTo,
          diet: "veg",
          avoidAllergens: new Set(),
          preferredCookId: "k2",
        },
      ],
      OPTS,
    );
    expect(result.unassigned).toHaveLength(0);
    expect(result.assignments[0]?.cookId).toBe("k1");
    // Flagged, so the customer can be told rather than silently swapped.
    expect(result.assignments[0]?.preferenceOverridden).toBe(true);
  });

  it("spills past a full favourite instead of waitlisting", () => {
    const cooks: Cook[] = [
      { ...base, id: "k1", declaredCapacity: 10 },
      { ...base, id: "popular", declaredCapacity: 5 }, // ceiling gives 4
    ];
    const boxes: BoxDemand[] = Array.from({ length: 8 }, (_, j) => ({
      id: `b${j}`,
      customerId: `c${j}`,
      deliverTo,
      diet: "veg",
      avoidAllergens: new Set<string>(),
      preferredCookId: "popular",
    }));
    const result = allocate(cooks, boxes, OPTS);

    expect(result.load.get("popular")).toBe(4);
    expect(result.load.get("k1")).toBe(4);
    expect(result.unassigned).toHaveLength(0);
    expect(result.assignments.filter((a) => a.preferenceOverridden)).toHaveLength(4);
  });

  it("never lets a preference reach an ineligible cook", () => {
    // A named cook who cannot serve the diet gets no arc, so the preference
    // has nothing to act on. Safety is not a matter of weight.
    fc.assert(
      fc.property(scenario, ([cooks, boxes]) => {
        const result = allocate(cooks, boxes, OPTS);
        for (const a of result.assignments) {
          const cook = cooks.find((c) => c.id === a.cookId);
          const box = boxes.find((b) => b.id === a.boxId);
          if (cook === undefined || box === undefined) continue;
          expect(isEligible(cook, box, OPTS)).toBe(true);
        }
      }),
      { numRuns: 150 },
    );
  });
});
