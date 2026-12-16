/**
 * BE-002 — the ledger itself.
 *
 * Append-only. Nothing is ever updated or deleted; a correction is a reversing
 * entry. The store below is in-memory so the invariants can be exercised by
 * property tests without a database — the same rules are enforced again in
 * schema.sql, because the database is the last line of defence.
 */
import { type Amount, amount, sum, ZERO } from "@dabba/domain";
import { type AccountCode, type AccountRef, accountKey, isDebitNormal } from "./accounts.js";
import { type JournalEntry, LedgerError, validateEntry } from "./journal.js";

export interface TrialBalance {
  readonly debits: Amount;
  readonly credits: Amount;
  readonly balanced: boolean;
  readonly byAccount: ReadonlyMap<string, Amount>;
}

export class Ledger {
  readonly #entries: JournalEntry[] = [];
  readonly #byIdempotencyKey = new Map<string, JournalEntry>();

  /**
   * Posts an entry. Safe to call repeatedly with the same idempotency key:
   * the first call writes, later ones return what was written.
   */
  post(entry: JournalEntry): JournalEntry {
    const existing = this.#byIdempotencyKey.get(entry.idempotencyKey);
    if (existing !== undefined) return existing;

    validateEntry(entry);
    this.#entries.push(entry);
    this.#byIdempotencyKey.set(entry.idempotencyKey, entry);
    return entry;
  }

  /** Reverses an entry by posting its mirror image. The original is untouched. */
  reverse(entryId: string, idempotencyKey: string, occurredAt: Date): JournalEntry {
    const original = this.#entries.find((e) => e.id === entryId);
    if (original === undefined) throw new LedgerError(`No entry ${entryId} to reverse`);
    return this.post({
      id: `${original.id}-reversal`,
      type: "REVERSAL",
      occurredAt,
      reference: original.reference,
      idempotencyKey,
      postings: original.postings.map((p) => ({
        account: p.account,
        amount: amount(-p.amount),
      })),
    });
  }

  get entries(): readonly JournalEntry[] {
    return this.#entries;
  }

  /** Signed balance: positive means net debit, negative means net credit. */
  rawBalance(ref: AccountRef): Amount {
    const key = accountKey(ref);
    let total = 0;
    for (const entry of this.#entries) {
      for (const p of entry.postings) {
        if (accountKey(p.account) === key) total += p.amount;
      }
    }
    return amount(total);
  }

  /**
   * Balance in the direction the account normally runs, so a customer's
   * advance reads as a positive liability rather than a negative number.
   */
  balance(ref: AccountRef): Amount {
    const raw = this.rawBalance(ref);
    return isDebitNormal(ref.code) ? raw : amount(-raw);
  }

  /** Total across every account of one code, e.g. all customer advances. */
  totalFor(code: AccountCode): Amount {
    let total = 0;
    for (const entry of this.#entries) {
      for (const p of entry.postings) {
        if (p.account.code === code) total += p.amount;
      }
    }
    return isDebitNormal(code) ? amount(total) : amount(-total);
  }

  /**
   * The report Shatakshi never had. Because every entry sums to zero, debits
   * and credits must always agree — if they do not, something wrote to the
   * ledger without going through `post`.
   */
  trialBalance(): TrialBalance {
    const byAccount = new Map<string, Amount>();
    let debits = 0;
    let credits = 0;

    for (const entry of this.#entries) {
      for (const p of entry.postings) {
        const key = accountKey(p.account);
        byAccount.set(key, amount((byAccount.get(key) ?? ZERO) + p.amount));
        if (p.amount > 0) debits += p.amount;
        else credits += -p.amount;
      }
    }

    return {
      debits: amount(debits),
      credits: amount(credits),
      balanced: debits === credits,
      byAccount,
    };
  }

  /** Every posting ever made, summed. Must be exactly zero, always. */
  conservation(): Amount {
    return sum(this.#entries.flatMap((e) => e.postings.map((p) => p.amount)));
  }
}
