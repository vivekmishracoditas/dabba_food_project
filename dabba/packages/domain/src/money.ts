/**
 * BE-001 — Money primitives.
 *
 * architecture.md §4.2: money is integer minor units (paise). A float anywhere
 * in money code is a bug, and float arithmetic is one of the classic causes of
 * the reconciliation failure this system exists to prevent.
 *
 * Two consequences run through this file:
 *
 *  1. There is no way to build an Amount from a JavaScript float. Decimal
 *     input is parsed from a string, digit by digit.
 *  2. Rates are rationals, not decimals. A commission of 15% is 15/100, never
 *     0.15, so no multiplication ever leaves the integers.
 */

declare const AMOUNT: unique symbol;

/** An amount in paise. Always an integer; may be negative. */
export type Amount = number & { readonly [AMOUNT]: true };

/** A rate as an exact rational, e.g. 15% is `{ numerator: 15, denominator: 100 }`. */
export interface Rate {
  readonly numerator: number;
  readonly denominator: number;
}

export class MoneyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MoneyError";
  }
}

export const ZERO = 0 as Amount;

/** Builds an Amount from a whole number of paise. */
export function amount(paise: number): Amount {
  if (!Number.isSafeInteger(paise)) {
    throw new MoneyError(`Amount must be a safe integer number of paise, got ${paise}`);
  }
  // Negating zero yields -0, which is not 0 under Object.is. A balance of
  // minus nothing is nothing; normalising here stops that leaking into
  // comparisons and reports.
  return (paise === 0 ? 0 : paise) as Amount;
}

/**
 * Parses a decimal string such as "1250.75" into paise, without float
 * arithmetic at any point. This is the only way decimal input enters the
 * system.
 */
export function parseAmount(text: string): Amount {
  const match = /^(-)?(\d+)(?:\.(\d{1,2}))?$/.exec(text.trim());
  if (!match) throw new MoneyError(`"${text}" is not a valid amount`);
  const [, sign, whole, frac = ""] = match;
  const paisePart = (frac + "00").slice(0, 2);
  const total = Number(whole) * 100 + Number(paisePart);
  return amount(sign === "-" ? -total : total);
}

/** Formats paise for display, e.g. 125075 becomes "1250.75". */
export function formatAmount(value: Amount): string {
  const negative = value < 0;
  const abs = Math.abs(value);
  const whole = Math.trunc(abs / 100);
  const frac = abs % 100;
  return `${negative ? "-" : ""}${whole}.${String(frac).padStart(2, "0")}`;
}

export function add(a: Amount, b: Amount): Amount {
  return amount(a + b);
}

export function subtract(a: Amount, b: Amount): Amount {
  return amount(a - b);
}

export function negate(a: Amount): Amount {
  return amount(-a);
}

export function sum(values: readonly Amount[]): Amount {
  let total = 0;
  for (const v of values) total += v;
  return amount(total);
}

export function rate(numerator: number, denominator: number): Rate {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator)) {
    throw new MoneyError("A rate must be built from integers");
  }
  if (denominator <= 0) throw new MoneyError("A rate denominator must be positive");
  if (numerator < 0) throw new MoneyError("A rate numerator must not be negative");
  return { numerator, denominator };
}

/**
 * Applies a rate, rounding half away from zero.
 *
 * Used on its own this can lose or gain a paisa against the complement. Where
 * an amount is being divided between parties, use `split`, which cannot.
 */
export function applyRate(value: Amount, r: Rate): Amount {
  const negative = value < 0;
  const abs = Math.abs(value);
  const scaled = abs * r.numerator;
  const rounded = Math.trunc((scaled * 2 + r.denominator) / (r.denominator * 2));
  return amount(negative ? -rounded : rounded);
}

/**
 * Divides an amount by integer weights, conserving every paisa.
 *
 * Uses the largest-remainder method: floor each share, then hand the leftover
 * paise out one at a time to the largest remainders. The returned shares
 * always sum exactly to `value`, which is what makes commission splits safe.
 */
export function split(value: Amount, weights: readonly number[]): Amount[] {
  if (weights.length === 0) throw new MoneyError("split needs at least one weight");
  if (weights.some((w) => !Number.isSafeInteger(w) || w < 0)) {
    throw new MoneyError("split weights must be non-negative integers");
  }
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  if (totalWeight === 0) throw new MoneyError("split weights must not all be zero");

  const negative = value < 0;
  const abs = Math.abs(value);

  const shares: number[] = [];
  const remainders: { index: number; remainder: number }[] = [];
  let allocated = 0;

  weights.forEach((w, index) => {
    const exact = abs * w;
    const share = Math.trunc(exact / totalWeight);
    shares.push(share);
    allocated += share;
    remainders.push({ index, remainder: exact % totalWeight });
  });

  let leftover = abs - allocated;
  remainders.sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; leftover > 0; i = (i + 1) % remainders.length) {
    const target = remainders[i];
    if (target === undefined) break;
    shares[target.index] = (shares[target.index] ?? 0) + 1;
    leftover -= 1;
  }

  return shares.map((s) => amount(negative ? -s : s));
}

/**
 * Splits an amount into a commission share and the remainder, conserving
 * every paisa. The cook is paid the remainder, so the two always add back to
 * the price exactly (architecture.md §4.4).
 */
export function splitByRate(value: Amount, r: Rate): { taken: Amount; rest: Amount } {
  const [taken, rest] = split(value, [r.numerator, r.denominator - r.numerator]);
  return { taken: taken ?? ZERO, rest: rest ?? ZERO };
}
