/**
 * QA — fault attribution. D-24, MON-4, MON-5.
 *
 * MON-5 asks that fault be settled by evidence rather than argument. The
 * properties below are the form that takes: whatever the timestamps, the two
 * contributions account for exactly the lateness the customer experienced, so
 * the split can be shown to a cook or a rider and disputed on the arithmetic.
 */
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { attribute, deriveDeadlines, DEFAULT_PROMISE as P, type StopDeadlines } from "./promise.js";

const D: StopDeadlines = deriveDeadlines(P, 60);
const minute = fc.integer({ min: 0, max: 24 * 60 });

describe("deadlines derive backward from the one promised time", () => {
  it("places ready, pickup and delivery in order", () => {
    expect(D.deliveredBy).toBe(13 * 60);
    expect(D.pickedUpBy).toBe(12 * 60);
    expect(D.readyBy).toBe(11 * 60 + 30);
  });

  it("lets a kitchen later in the route finish later", () => {
    const early = deriveDeadlines(P, 90);
    const late = deriveDeadlines(P, 20);
    expect(late.readyBy).toBeGreaterThan(early.readyBy);
    expect(early.deliveredBy).toBe(late.deliveredBy);
  });

  it("refuses a negative route leg", () => {
    expect(() => deriveDeadlines(P, -1)).toThrow();
  });
});

describe("the arithmetic always adds up", () => {
  it("contributions sum to exactly the lateness the customer experienced", () => {
    fc.assert(
      fc.property(minute, minute, minute, (readyAt, pickedUpAt, deliveredAt) => {
        const r = attribute(D, { readyAt, pickedUpAt, deliveredAt }, P);
        if (r.outcome === "ON_TIME") return;
        expect(r.cookContribution + r.riderContribution + r.platformContribution).toBe(
          r.minutesLate,
        );
      }),
      { numRuns: 500 },
    );
  });

  it("never attributes a negative share to anyone", () => {
    fc.assert(
      fc.property(minute, minute, minute, (readyAt, pickedUpAt, deliveredAt) => {
        const r = attribute(D, { readyAt, pickedUpAt, deliveredAt }, P);
        expect(r.cookContribution).toBeGreaterThanOrEqual(0);
        expect(r.riderContribution).toBeGreaterThanOrEqual(0);
        expect(r.platformContribution).toBeGreaterThanOrEqual(0);
      }),
      { numRuns: 500 },
    );
  });

  it("compensates if and only if someone is at fault", () => {
    fc.assert(
      fc.property(minute, minute, minute, (readyAt, pickedUpAt, deliveredAt) => {
        const r = attribute(D, { readyAt, pickedUpAt, deliveredAt }, P);
        expect(r.compensate).toBe(r.fault !== "NONE");
      }),
      { numRuns: 500 },
    );
  });

  it("charges for every box that usefully arrived, and no other", () => {
    fc.assert(
      fc.property(minute, minute, minute, (readyAt, pickedUpAt, deliveredAt) => {
        const r = attribute(D, { readyAt, pickedUpAt, deliveredAt }, P);
        expect(r.chargeable).toBe(r.outcome !== "NOT_DELIVERED");
      }),
      { numRuns: 500 },
    );
  });
});

describe("the cases the business actually argues about", () => {
  it("is on time, and free, when the box lands inside the grace band", () => {
    const r = attribute(D, { readyAt: 11 * 60, pickedUpAt: 12 * 60, deliveredAt: 13 * 60 + 10 }, P);
    expect(r.outcome).toBe("ON_TIME");
    expect(r.compensate).toBe(false);
    expect(r.chargeable).toBe(true);
  });

  it("records a cook overrun the route absorbed, but charges nobody for it", () => {
    // The cook finished 20 minutes late; the rider made it up. The customer
    // noticed nothing, so nobody pays — but the cook's record remembers.
    const r = attribute(
      D,
      { readyAt: D.readyBy + 20, pickedUpAt: D.pickedUpBy + 5, deliveredAt: D.deliveredBy },
      P,
    );
    expect(r.outcome).toBe("ON_TIME");
    expect(r.cookOverran).toBe(true);
    expect(r.compensate).toBe(false);
    expect(r.fault).toBe("NONE");
  });

  it("blames the cook when the cook caused the delay", () => {
    const r = attribute(
      D,
      { readyAt: D.readyBy + 40, pickedUpAt: D.pickedUpBy + 40, deliveredAt: D.deliveredBy + 40 },
      P,
    );
    expect(r.outcome).toBe("LATE");
    expect(r.fault).toBe("COOK");
    expect(r.cookContribution).toBe(40);
    expect(r.riderContribution).toBe(0);
  });

  it("blames the rider when they collected late from a ready kitchen", () => {
    const r = attribute(
      D,
      { readyAt: D.readyBy, pickedUpAt: D.pickedUpBy + 30, deliveredAt: D.deliveredBy + 30 },
      P,
    );
    expect(r.fault).toBe("RIDER");
    expect(r.cookContribution).toBe(0);
    expect(r.riderContribution).toBe(30);
    expect(r.platformContribution).toBe(0);
  });

  it("blames the platform when the kitchen and the collection were both on time", () => {
    // Nobody overran. The box was collected on schedule and still arrived
    // late, so the route was under-budgeted or the traffic was not what was
    // planned for. The platform planned it, so the platform wears it — and a
    // rider who did everything asked of them is not charged for it.
    const r = attribute(
      D,
      { readyAt: D.readyBy, pickedUpAt: D.pickedUpBy, deliveredAt: D.deliveredBy + 30 },
      P,
    );
    expect(r.fault).toBe("PLATFORM");
    expect(r.cookContribution).toBe(0);
    expect(r.riderContribution).toBe(0);
    expect(r.platformContribution).toBe(30);
  });

  it("splits a delay both the cook and the rider added to", () => {
    const r = attribute(
      D,
      { readyAt: D.readyBy + 20, pickedUpAt: D.pickedUpBy + 50, deliveredAt: D.deliveredBy + 50 },
      P,
    );
    expect(r.cookContribution).toBe(20);
    expect(r.riderContribution).toBe(30);
    expect(r.platformContribution).toBe(0);
    expect(r.fault).toBe("RIDER");
  });

  it("credits a rider who clawed back half an inherited delay", () => {
    // The whole reason fault follows slack rather than sequence: the rider
    // touched the box last, and is the one who rescued it.
    const r = attribute(
      D,
      { readyAt: D.readyBy + 40, pickedUpAt: D.pickedUpBy + 40, deliveredAt: D.deliveredBy + 20 },
      P,
    );
    expect(r.fault).toBe("COOK");
    expect(r.cookContribution).toBe(20);
    expect(r.riderContribution).toBe(0);
  });

  it("treats a box past the abandonment threshold as never delivered", () => {
    const r = attribute(
      D,
      { readyAt: D.readyBy, pickedUpAt: D.pickedUpBy, deliveredAt: D.deliveredBy + 60 },
      P,
    );
    expect(r.outcome).toBe("NOT_DELIVERED");
    expect(r.chargeable).toBe(false); // CUST-7
    expect(r.compensate).toBe(true); // CUST-10
  });

  it("treats a box that never arrived the same way", () => {
    const r = attribute(D, { readyAt: D.readyBy, pickedUpAt: D.pickedUpBy }, P);
    expect(r.outcome).toBe("NOT_DELIVERED");
    expect(r.chargeable).toBe(false);
    expect(r.compensate).toBe(true);
  });
});
