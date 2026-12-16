/**
 * BE-002 / BE-022 — the money flows from architecture.md §4.4.
 *
 * Each returns an entry rather than posting it, so callers stay in control of
 * transaction boundaries and tests can inspect before committing.
 */
import { type Amount, type Rate, splitByRate } from "@dabba/domain";
import type { JournalEntry } from "./journal.js";
import { credit, debit, LedgerError } from "./journal.js";

export interface AdvanceCollected {
  entryId: string;
  customerId: string;
  amount: Amount;
  occurredAt: Date;
  idempotencyKey: string;
  reference: string;
}

/**
 * Money arrives before the service is rendered, so it is a LIABILITY, not
 * revenue. architecture.md §4.1 — this single fact is the fix for the pilot's
 * reconciliation failure.
 */
export function advanceCollected(input: AdvanceCollected): JournalEntry {
  return {
    id: input.entryId,
    type: "ADVANCE_COLLECTED",
    occurredAt: input.occurredAt,
    reference: input.reference,
    idempotencyKey: input.idempotencyKey,
    postings: [
      debit({ code: "BANK" }, input.amount),
      credit({ code: "CUSTOMER_ADVANCE", ownerId: input.customerId }, input.amount),
    ],
  };
}

export interface MealDelivered {
  entryId: string;
  customerId: string;
  cookId: string;
  price: Amount;
  commission: Rate;
  occurredAt: Date;
  idempotencyKey: string;
  /** The meal order id. */
  reference: string;
}

/**
 * Revenue is recognised one meal at a time, as it is delivered.
 *
 * A skipped meal produces no entry at all — nothing was consumed, so there is
 * nothing to draw down and no refund to compute. CUST-7 is satisfied
 * structurally rather than by logic anyone has to remember.
 */
export function mealDelivered(input: MealDelivered): JournalEntry {
  if (input.price <= 0) {
    throw new LedgerError(`A delivered meal must have a positive price, got ${input.price}`);
  }
  const { taken: commission, rest: cookShare } = splitByRate(input.price, input.commission);

  // On a very small price the commission rounds to nothing. A zero posting
  // records no movement, so it is dropped rather than written — found by the
  // conservation property test, not by anyone reading this code.
  const postings = [
    debit({ code: "CUSTOMER_ADVANCE", ownerId: input.customerId }, input.price),
    credit({ code: "COOK_PAYABLE", ownerId: input.cookId }, cookShare),
    credit({ code: "COMMISSION_REVENUE" }, commission),
  ].filter((p) => p.amount !== 0);

  return {
    id: input.entryId,
    type: "MEAL_DELIVERED",
    occurredAt: input.occurredAt,
    reference: input.reference,
    idempotencyKey: input.idempotencyKey,
    postings,
  };
}

export interface CookPayout {
  entryId: string;
  cookId: string;
  amount: Amount;
  occurredAt: Date;
  idempotencyKey: string;
  reference: string;
}

export function cookPayout(input: CookPayout): JournalEntry {
  return {
    id: input.entryId,
    type: "COOK_PAYOUT",
    occurredAt: input.occurredAt,
    reference: input.reference,
    idempotencyKey: input.idempotencyKey,
    postings: [
      debit({ code: "COOK_PAYABLE", ownerId: input.cookId }, input.amount),
      credit({ code: "BANK" }, input.amount),
    ],
  };
}

export interface RefundIssued {
  entryId: string;
  customerId: string;
  amount: Amount;
  occurredAt: Date;
  idempotencyKey: string;
  reference: string;
}

export function refundIssued(input: RefundIssued): JournalEntry {
  return {
    id: input.entryId,
    type: "REFUND_ISSUED",
    occurredAt: input.occurredAt,
    reference: input.reference,
    idempotencyKey: input.idempotencyKey,
    postings: [
      debit({ code: "CUSTOMER_ADVANCE", ownerId: input.customerId }, input.amount),
      credit({ code: "BANK" }, input.amount),
    ],
  };
}
