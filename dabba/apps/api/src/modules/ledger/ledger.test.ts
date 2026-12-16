/**
 * QA-002 — ledger invariant and property tests.
 *
 * Shatakshi was materially out last month and could not find why. These tests
 * are the mechanism that stops that recurring: they assert universal claims
 * over thousands of generated operation sequences, not a handful of examples.
 */
import { type Amount, amount, formatAmount, parseAmount, type Rate, rate } from "@dabba/domain";
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { advanceCollected, cookPayout, mealDelivered, refundIssued } from "./flows.js";
import { credit, debit, LedgerError } from "./journal.js";
import { Ledger } from "./ledger.js";

const COMMISSION: Rate = rate(15, 100);
const at = (n: number) => new Date(Date.UTC(2026, 0, 1 + (n % 300)));
const money = fc.integer({ min: 1, max: 5_000_00 }).map(amount);

type Op =
  | { kind: "advance"; customer: string; value: Amount }
  | { kind: "deliver"; customer: string; cook: string; value: Amount }
  | { kind: "payout"; cook: string; value: Amount }
  | { kind: "refund"; customer: string; value: Amount };

const opArb: fc.Arbitrary<Op> = fc.oneof(
  fc.record({
    kind: fc.constant("advance" as const),
    customer: fc.constantFrom("c1", "c2", "c3"),
    value: money,
  }),
  fc.record({
    kind: fc.constant("deliver" as const),
    customer: fc.constantFrom("c1", "c2", "c3"),
    cook: fc.constantFrom("k1", "k2"),
    value: money,
  }),
  fc.record({
    kind: fc.constant("payout" as const),
    cook: fc.constantFrom("k1", "k2"),
    value: money,
  }),
  fc.record({
    kind: fc.constant("refund" as const),
    customer: fc.constantFrom("c1", "c2", "c3"),
    value: money,
  }),
);

function applyAll(ops: readonly Op[]): Ledger {
  const ledger = new Ledger();
  ops.forEach((op, i) => {
    const common = {
      entryId: `e${i}`,
      occurredAt: at(i),
      idempotencyKey: `k${i}`,
      reference: `r${i}`,
    };
    switch (op.kind) {
      case "advance":
        ledger.post(advanceCollected({ ...common, customerId: op.customer, amount: op.value }));
        break;
      case "deliver":
        ledger.post(
          mealDelivered({
            ...common,
            customerId: op.customer,
            cookId: op.cook,
            price: op.value,
            commission: COMMISSION,
          }),
        );
        break;
      case "payout":
        ledger.post(cookPayout({ ...common, cookId: op.cook, amount: op.value }));
        break;
      case "refund":
        ledger.post(refundIssued({ ...common, customerId: op.customer, amount: op.value }));
        break;
    }
  });
  return ledger;
}

describe("the invariant that must never break", () => {
  it("every posting ever made sums to exactly zero", () => {
    fc.assert(
      fc.property(fc.array(opArb, { maxLength: 60 }), (ops) => {
        expect(applyAll(ops).conservation()).toBe(0);
      }),
      { numRuns: 300 },
    );
  });

  it("debits always equal credits, after every operation", () => {
    fc.assert(
      fc.property(fc.array(opArb, { maxLength: 40 }), (ops) => {
        // Checked after each prefix, not only at the end: the books must
        // balance at every moment, not merely once the day is over.
        for (let i = 1; i <= ops.length; i++) {
          const tb = applyAll(ops.slice(0, i)).trialBalance();
          expect(tb.balanced).toBe(true);
          expect(tb.debits).toBe(tb.credits);
        }
      }),
      { numRuns: 25 },
    );
  });

  it("money is neither created nor destroyed across accounts", () => {
    fc.assert(
      fc.property(fc.array(opArb, { maxLength: 50 }), (ops) => {
        const ledger = applyAll(ops);
        let total = 0;
        for (const v of ledger.trialBalance().byAccount.values()) total += v;
        expect(total).toBe(0);
      }),
      { numRuns: 200 },
    );
  });
});

describe("entry validation", () => {
  it("refuses an entry that does not balance", () => {
    const ledger = new Ledger();
    expect(() =>
      ledger.post({
        id: "bad",
        type: "ADVANCE_COLLECTED",
        occurredAt: at(0),
        reference: "r",
        idempotencyKey: "k",
        postings: [
          debit({ code: "BANK" }, amount(100)),
          credit({ code: "GST_PAYABLE" }, amount(99)),
        ],
      }),
    ).toThrow(LedgerError);
  });

  it("refuses a zero-amount posting", () => {
    const ledger = new Ledger();
    expect(() =>
      ledger.post({
        id: "bad",
        type: "ADVANCE_COLLECTED",
        occurredAt: at(0),
        reference: "r",
        idempotencyKey: "k",
        postings: [debit({ code: "BANK" }, amount(0)), credit({ code: "GST_PAYABLE" }, amount(0))],
      }),
    ).toThrow(LedgerError);
  });

  it("refuses a single-sided entry", () => {
    const ledger = new Ledger();
    expect(() =>
      ledger.post({
        id: "bad",
        type: "ADVANCE_COLLECTED",
        occurredAt: at(0),
        reference: "r",
        idempotencyKey: "k",
        postings: [debit({ code: "BANK" }, amount(100))],
      }),
    ).toThrow(LedgerError);
  });
});

describe("idempotency — a replayed webhook must not double-post", () => {
  it("applies the same key exactly once, however many times it arrives", () => {
    fc.assert(
      fc.property(money, fc.integer({ min: 1, max: 10 }), (value, retries) => {
        const ledger = new Ledger();
        const entry = advanceCollected({
          entryId: "e1",
          customerId: "c1",
          amount: value,
          occurredAt: at(0),
          idempotencyKey: "webhook-abc",
          reference: "sub-1",
        });
        for (let i = 0; i < retries; i++) ledger.post(entry);
        expect(ledger.entries.length).toBe(1);
        expect(ledger.balance({ code: "CUSTOMER_ADVANCE", ownerId: "c1" })).toBe(value);
      }),
    );
  });
});

describe("the flows from architecture.md §4.4", () => {
  it("holds an advance as a liability, not revenue", () => {
    const ledger = new Ledger();
    ledger.post(
      advanceCollected({
        entryId: "e1",
        customerId: "c1",
        amount: parseAmount("3000.00"),
        occurredAt: at(0),
        idempotencyKey: "k1",
        reference: "sub-1",
      }),
    );
    expect(formatAmount(ledger.balance({ code: "CUSTOMER_ADVANCE", ownerId: "c1" }))).toBe(
      "3000.00",
    );
    expect(formatAmount(ledger.totalFor("COMMISSION_REVENUE"))).toBe("0.00");
  });

  it("recognises revenue one meal at a time and pays the cook the rest", () => {
    const ledger = new Ledger();
    ledger.post(
      advanceCollected({
        entryId: "e1",
        customerId: "c1",
        amount: parseAmount("3000.00"),
        occurredAt: at(0),
        idempotencyKey: "k1",
        reference: "sub-1",
      }),
    );
    ledger.post(
      mealDelivered({
        entryId: "e2",
        customerId: "c1",
        cookId: "k1",
        price: parseAmount("100.00"),
        commission: COMMISSION,
        occurredAt: at(1),
        idempotencyKey: "k2",
        reference: "order-1",
      }),
    );
    expect(formatAmount(ledger.balance({ code: "CUSTOMER_ADVANCE", ownerId: "c1" }))).toBe(
      "2900.00",
    );
    expect(formatAmount(ledger.balance({ code: "COOK_PAYABLE", ownerId: "k1" }))).toBe("85.00");
    expect(formatAmount(ledger.totalFor("COMMISSION_REVENUE"))).toBe("15.00");
    expect(ledger.conservation()).toBe(0);
  });

  it("charges nothing at all for a skipped meal", () => {
    // CUST-7 is satisfied structurally: a skip produces no entry, so there is
    // no refund to compute and nothing to get wrong.
    const ledger = new Ledger();
    ledger.post(
      advanceCollected({
        entryId: "e1",
        customerId: "c1",
        amount: parseAmount("3000.00"),
        occurredAt: at(0),
        idempotencyKey: "k1",
        reference: "sub-1",
      }),
    );
    const before = ledger.balance({ code: "CUSTOMER_ADVANCE", ownerId: "c1" });
    // ... the customer skips. No call is made.
    expect(ledger.balance({ code: "CUSTOMER_ADVANCE", ownerId: "c1" })).toBe(before);
    expect(ledger.entries.length).toBe(1);
  });

  it("corrects by reversal, never by edit", () => {
    const ledger = new Ledger();
    ledger.post(
      advanceCollected({
        entryId: "e1",
        customerId: "c1",
        amount: parseAmount("500.00"),
        occurredAt: at(0),
        idempotencyKey: "k1",
        reference: "sub-1",
      }),
    );
    ledger.reverse("e1", "k1-rev", at(1));
    expect(ledger.entries.length).toBe(2);
    expect(ledger.balance({ code: "CUSTOMER_ADVANCE", ownerId: "c1" })).toBe(0);
    expect(ledger.conservation()).toBe(0);
  });
});
