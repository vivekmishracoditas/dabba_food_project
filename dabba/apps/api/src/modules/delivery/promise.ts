/**
 * BE-019 / BE-020 — the delivery promise and fault attribution. D-24.
 *
 * MON-5 requires that fault be settled by evidence rather than argument. That
 * is only possible if there is something to measure against, which is why the
 * single customer-facing promise is expanded into three internal deadlines.
 *
 * All times here are minutes past local midnight on the delivery date. The
 * platform runs in one city, so local wall-clock time is the honest
 * representation; a timezone belongs here the day a second city does.
 */

export interface DeliveryPromise {
  /** What the customer is told: delivered by this time. D-24 sets 13:00. */
  readonly deliveredBy: number;
  /** Past this much overrun, the box is late and CUST-10 applies. */
  readonly graceMinutes: number;
  /** Past this much overrun, the box counts as never delivered at all. */
  readonly abandonAfterMinutes: number;
  /** Time a rider is allowed between collecting and the kitchen being ready. */
  readonly kitchenSlackMinutes: number;
}

export const DEFAULT_PROMISE: DeliveryPromise = {
  deliveredBy: 13 * 60,
  graceMinutes: 15,
  abandonAfterMinutes: 45,
  kitchenSlackMinutes: 30,
};

export interface StopDeadlines {
  readonly readyBy: number;
  readonly pickedUpBy: number;
  readonly deliveredBy: number;
}

/**
 * Works the deadlines backward from the promise.
 *
 * `routeLegMinutes` is how long this kitchen's boxes take to reach their
 * customers once collected, so a kitchen late in a route is legitimately
 * allowed to finish later than one at the start. It comes from the built
 * route, which is why ready_by is per cook and per day rather than fixed.
 */
export function deriveDeadlines(promise: DeliveryPromise, routeLegMinutes: number): StopDeadlines {
  if (routeLegMinutes < 0) throw new Error("A route leg cannot be negative");
  const pickedUpBy = promise.deliveredBy - routeLegMinutes;
  return {
    readyBy: pickedUpBy - promise.kitchenSlackMinutes,
    pickedUpBy,
    deliveredBy: promise.deliveredBy,
  };
}

/** The three timestamps DEL-6 captures. `deliveredAt` absent means it never arrived. */
export interface Handoff {
  readonly readyAt: number;
  readonly pickedUpAt: number;
  readonly deliveredAt?: number | undefined;
}

export type Outcome = "ON_TIME" | "LATE" | "NOT_DELIVERED";
export type Fault = "NONE" | "COOK" | "RIDER" | "PLATFORM";

export interface Attribution {
  readonly outcome: Outcome;
  /** Minutes past the promise, as the customer experienced it. */
  readonly minutesLate: number;
  readonly fault: Fault;
  /** Of the lateness, how much the cook's overrun accounts for. */
  readonly cookContribution: number;
  /** How much the rider added by collecting later than the cook forced. */
  readonly riderContribution: number;
  /**
   * What neither overrun explains: the kitchen was ready, the rider collected
   * on time, and the box still arrived late. The route was under-budgeted or
   * the traffic was not what was planned for — either way the platform
   * planned it, so the platform wears it (D-18).
   */
  readonly platformContribution: number;
  /**
   * The cook finished after `ready_by`, whether or not the customer noticed.
   * Recorded for reliability even when the route absorbed it.
   */
  readonly cookOverran: boolean;
  /** CUST-10 applies: the customer is owed a remedy. */
  readonly compensate: boolean;
  /** CUST-7: a box that never usefully arrived is not charged for. */
  readonly chargeable: boolean;
}

/**
 * Settles what happened, from timestamps alone.
 *
 * Fault follows whoever consumed the slack, not whoever held the box last —
 * a rider who inherits a late box and claws back half the delay should not
 * wear the whole of it.
 */
export function attribute(
  deadlines: StopDeadlines,
  handoff: Handoff,
  promise: DeliveryPromise = DEFAULT_PROMISE,
): Attribution {
  const cookOverrun = Math.max(0, handoff.readyAt - deadlines.readyBy);
  const cookOverran = cookOverrun > 0;

  // Never arrived, or arrived so late it was no longer lunch.
  if (
    handoff.deliveredAt === undefined ||
    handoff.deliveredAt > deadlines.deliveredBy + promise.abandonAfterMinutes
  ) {
    const lateness =
      handoff.deliveredAt === undefined
        ? Number.POSITIVE_INFINITY
        : handoff.deliveredAt - deadlines.deliveredBy;
    const split = Number.isFinite(lateness)
      ? share(deadlines, handoff, cookOverrun, lateness)
      : // It never arrived, so there is no lateness to divide. Fault follows
        // the only evidence there is: whether the kitchen or the collection
        // overran at all.
        {
          minutesLate: 0,
          fault: faultOf(cookOverrun, Math.max(0, handoff.pickedUpAt - deadlines.pickedUpBy), 0),
          cookContribution: 0,
          riderContribution: 0,
          platformContribution: 0,
        };
    return {
      outcome: "NOT_DELIVERED",
      ...split,
      cookOverran,
      compensate: true,
      chargeable: false,
    };
  }

  const minutesLate = Math.max(0, handoff.deliveredAt - deadlines.deliveredBy);

  // Inside the grace band the customer got their lunch. A cook overrun the
  // route absorbed is still recorded, but nobody pays for it.
  if (minutesLate <= promise.graceMinutes) {
    return {
      outcome: "ON_TIME",
      minutesLate,
      fault: "NONE",
      cookContribution: 0,
      riderContribution: 0,
      platformContribution: 0,
      cookOverran,
      compensate: false,
      chargeable: true,
    };
  }

  return {
    outcome: "LATE",
    ...share(deadlines, handoff, cookOverrun, minutesLate),
    cookOverran,
    compensate: true,
    chargeable: true,
  };
}

/**
 * Divides the lateness between the three parties.
 *
 * Each is charged only for delay it added. The cook is charged for finishing
 * late; the rider for collecting later than the cook's overrun forced them to;
 * the platform for whatever is left, which is the part no overrun explains.
 */
function share(
  deadlines: StopDeadlines,
  handoff: Handoff,
  cookOverrun: number,
  minutesLate: number,
): {
  minutesLate: number;
  fault: Fault;
  cookContribution: number;
  riderContribution: number;
  platformContribution: number;
} {
  const pickupOverrun = Math.max(0, handoff.pickedUpAt - deadlines.pickedUpBy);
  const cookContribution = Math.min(cookOverrun, minutesLate);
  // Only the part of a late collection the cook did not force.
  const riderCollectionDelay = Math.max(0, pickupOverrun - cookOverrun);
  const riderContribution = Math.min(riderCollectionDelay, minutesLate - cookContribution);
  const platformContribution = minutesLate - cookContribution - riderContribution;

  return {
    minutesLate,
    fault: faultOf(cookContribution, riderContribution, platformContribution),
    cookContribution,
    riderContribution,
    platformContribution,
  };
}

/** D-18: the largest contribution carries it; a tie falls to the platform. */
function faultOf(cook: number, rider: number, platform: number): Fault {
  if (cook === 0 && rider === 0 && platform === 0) return "NONE";
  if (cook > rider && cook > platform) return "COOK";
  if (rider > cook && rider > platform) return "RIDER";
  return "PLATFORM";
}
