/**
 * BE-002 — journal entries and postings.
 *
 * architecture.md §4.2. Postings carry a signed amount: debit positive,
 * credit negative. An entry is valid only if its postings sum to zero, which
 * is checked here and again by the database (schema.sql).
 */
import { type Amount, sum } from "@dabba/domain";
import { type AccountRef, accountKey } from "./accounts.js";

export interface Posting {
  readonly account: AccountRef;
  /** Debit positive, credit negative. Never zero. */
  readonly amount: Amount;
}

export type EntryType =
  | "ADVANCE_COLLECTED"
  | "MEAL_DELIVERED"
  | "LATE_CANCELLATION_CHARGED"
  | "COMPENSATION_ISSUED"
  | "COMPENSATION_REDEEMED"
  | "COOK_PAYOUT"
  | "CASH_COLLECTED"
  | "CASH_DEPOSITED"
  | "REFUND_ISSUED"
  | "REVERSAL";

export interface JournalEntry {
  readonly id: string;
  readonly type: EntryType;
  readonly occurredAt: Date;
  /** The business object this entry is about, e.g. a meal order id. */
  readonly reference: string;
  /**
   * Makes posting safe to retry. A replayed gateway webhook or a resynced
   * rider event must never post twice (architecture.md §4.2).
   */
  readonly idempotencyKey: string;
  readonly postings: readonly Posting[];
}

export class LedgerError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LedgerError";
  }
}

export function validateEntry(entry: JournalEntry): void {
  if (entry.postings.length < 2) {
    throw new LedgerError(`Entry ${entry.id} needs at least two postings`);
  }
  if (entry.postings.some((p) => p.amount === 0)) {
    throw new LedgerError(`Entry ${entry.id} has a zero-amount posting`);
  }
  const total = sum(entry.postings.map((p) => p.amount));
  if (total !== 0) {
    throw new LedgerError(`Entry ${entry.id} does not balance: postings sum to ${total}`);
  }
  const seen = new Set<string>();
  for (const p of entry.postings) {
    const key = accountKey(p.account);
    if (seen.has(key)) {
      throw new LedgerError(`Entry ${entry.id} posts to ${key} more than once`);
    }
    seen.add(key);
  }
}

export function debit(account: AccountRef, amount: Amount): Posting {
  return { account, amount };
}

export function credit(account: AccountRef, amount: Amount): Posting {
  return { account, amount: -amount as Amount };
}
