/**
 * BE-002 — the chart of accounts. architecture.md §4.3.
 */

export type AccountType = "ASSET" | "LIABILITY" | "REVENUE" | "EXPENSE";

export const ACCOUNT_TYPES = {
  BANK: "ASSET",
  CASH_IN_TRANSIT: "ASSET",
  RIDER_RECOVERABLE: "ASSET",
  CUSTOMER_ADVANCE: "LIABILITY",
  CUSTOMER_CREDIT: "LIABILITY",
  COOK_PAYABLE: "LIABILITY",
  BOX_DEPOSIT: "LIABILITY",
  GST_PAYABLE: "LIABILITY",
  COMMISSION_REVENUE: "REVENUE",
  COMPENSATION_EXPENSE: "EXPENSE",
  COOK_SUPPORT_EXPENSE: "EXPENSE",
} as const satisfies Record<string, AccountType>;

export type AccountCode = keyof typeof ACCOUNT_TYPES;

/**
 * An account, optionally owned by one party.
 *
 * Per-owner accounts matter: architecture.md §4.5 keeps one cash-in-transit
 * account per rider, because an aggregate account hides exactly the problem
 * daily settlement exists to catch.
 */
export interface AccountRef {
  readonly code: AccountCode;
  readonly ownerId?: string;
}

export function accountType(code: AccountCode): AccountType {
  return ACCOUNT_TYPES[code];
}

/** Debit-normal accounts increase on debit; credit-normal on credit. */
export function isDebitNormal(code: AccountCode): boolean {
  const t = accountType(code);
  return t === "ASSET" || t === "EXPENSE";
}

export function accountKey(ref: AccountRef): string {
  return ref.ownerId === undefined ? ref.code : `${ref.code}:${ref.ownerId}`;
}
