import fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  type Amount,
  amount,
  applyRate,
  formatAmount,
  MoneyError,
  parseAmount,
  rate,
  split,
  splitByRate,
  sum,
  ZERO,
} from "./money.js";

const anyAmount = fc.integer({ min: -100_000_000, max: 100_000_000 }).map(amount);
const positiveAmount = fc.integer({ min: 0, max: 100_000_000 }).map(amount);

describe("amount construction", () => {
  it("refuses a non-integer", () => {
    expect(() => amount(10.5)).toThrow(MoneyError);
  });

  it("parses a decimal string without float arithmetic", () => {
    expect(parseAmount("1250.75")).toBe(125075);
    expect(parseAmount("0.05")).toBe(5);
    expect(parseAmount("100")).toBe(10000);
    expect(parseAmount("-12.30")).toBe(-1230);
  });

  it("refuses malformed input", () => {
    for (const bad of ["", "abc", "1.234", "1,000", "1.2.3", " "]) {
      expect(() => parseAmount(bad)).toThrow(MoneyError);
    }
  });

  it("round-trips through formatting", () => {
    fc.assert(
      fc.property(anyAmount, (a) => {
        expect(parseAmount(formatAmount(a))).toBe(a);
      }),
    );
  });
});

describe("split — the invariant that protects every commission", () => {
  it("conserves the total exactly, whatever the weights", () => {
    fc.assert(
      fc.property(
        positiveAmount,
        fc.array(fc.integer({ min: 0, max: 1000 }), { minLength: 1, maxLength: 8 }),
        (value, weights) => {
          fc.pre(weights.reduce((a, b) => a + b, 0) > 0);
          const shares = split(value, weights);
          expect(sum(shares)).toBe(value);
        },
      ),
    );
  });

  it("never produces a negative share from a positive amount", () => {
    fc.assert(
      fc.property(
        positiveAmount,
        fc.array(fc.integer({ min: 0, max: 100 }), { minLength: 1, maxLength: 5 }),
        (value, weights) => {
          fc.pre(weights.reduce((a, b) => a + b, 0) > 0);
          for (const s of split(value, weights)) expect(s).toBeGreaterThanOrEqual(0);
        },
      ),
    );
  });

  it("gives shares that differ by at most one paisa for equal weights", () => {
    fc.assert(
      fc.property(positiveAmount, fc.integer({ min: 1, max: 7 }), (value, n) => {
        const shares = split(value, Array(n).fill(1));
        expect(Math.max(...shares) - Math.min(...shares)).toBeLessThanOrEqual(1);
      }),
    );
  });
});

describe("splitByRate — commission (D-20)", () => {
  const commission = rate(15, 100);

  it("always adds back to the price exactly", () => {
    fc.assert(
      fc.property(positiveAmount, (price) => {
        const { taken, rest } = splitByRate(price, commission);
        expect(taken + rest).toBe(price);
      }),
    );
  });

  it("splits a round price the obvious way", () => {
    const { taken, rest } = splitByRate(amount(10000), commission);
    expect(formatAmount(taken)).toBe("15.00");
    expect(formatAmount(rest)).toBe("85.00");
  });

  it("loses no paisa on an awkward price", () => {
    // 93.33 at 15% is 13.9995 — the kind of number that goes missing.
    const price = parseAmount("93.33");
    const { taken, rest } = splitByRate(price, commission);
    expect(taken + rest).toBe(price);
    expect(formatAmount(taken)).toBe("14.00");
    expect(formatAmount(rest)).toBe("79.33");
  });
});

describe("applyRate", () => {
  it("is zero for a zero amount", () => {
    expect(applyRate(ZERO, rate(15, 100))).toBe(0);
  });

  it("rounds half away from zero", () => {
    expect(applyRate(amount(5), rate(1, 2))).toBe(3);
    expect(applyRate(amount(-5), rate(1, 2))).toBe(-3);
  });

  it("refuses an invalid rate", () => {
    expect(() => rate(1, 0)).toThrow(MoneyError);
    expect(() => rate(-1, 100)).toThrow(MoneyError);
  });
});

describe("sum", () => {
  it("is order independent", () => {
    fc.assert(
      fc.property(fc.array(anyAmount, { maxLength: 20 }), (values) => {
        const reversed = [...values].reverse() as Amount[];
        expect(sum(values)).toBe(sum(reversed));
      }),
    );
  });
});
