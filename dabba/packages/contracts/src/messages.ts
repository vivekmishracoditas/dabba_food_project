/**
 * D-25 — the message catalogue.
 *
 * Every user-facing notification the platform sends is a CODE plus typed
 * DATA. The server never composes a sentence, because a sentence composed on
 * the server cannot be translated, cannot be replaced by an icon, and cannot
 * be read aloud in a language the server did not know about.
 *
 * This is enforced in CI: a prose-shaped string literal in this package fails
 * the build. See tools/check-boundaries.mjs and literacy-charter.md.
 */

export type Audience = "CUSTOMER" | "COOK" | "RIDER" | "OPS";

export interface MessageSpec {
  readonly audience: Audience;
  /**
   * True when the recipient may not read. Such a message MUST be renderable
   * as icon, numeral and colour alone — the text is support, not the message.
   * Every COOK and RIDER message is one of these.
   */
  readonly literacyCritical: boolean;
}

/**
 * The catalogue. Codes are identifiers, never sentences: the client owns
 * every word the user sees.
 */
export const MESSAGES = {
  // --- Customer -----------------------------------------------------------
  BOX_ON_WAY: { audience: "CUSTOMER", literacyCritical: false },
  BOX_DELIVERED: { audience: "CUSTOMER", literacyCritical: false },
  /** D-24. Data: { minutesLate }. */
  BOX_LATE: { audience: "CUSTOMER", literacyCritical: false },
  /** D-24, past the abandonment threshold. Not charged for. */
  BOX_NOT_DELIVERED: { audience: "CUSTOMER", literacyCritical: false },
  /**
   * D-23. A named cook was overridden. Data carries the reason code, so the
   * override is always explained and never silent.
   */
  COOK_CHANGED: { audience: "CUSTOMER", literacyCritical: false },
  /** D-9: a week's notice. Data: { fromDate, newPriceMinor }. */
  PRICE_CHANGE_NOTICE: { audience: "CUSTOMER", literacyCritical: false },
  SUBSCRIPTION_RENEWING: { audience: "CUSTOMER", literacyCritical: false },
  /** CUST-16. Data: { position } or release. */
  WAITLIST_RELEASED: { audience: "CUSTOMER", literacyCritical: false },
  /** CUST-10. Data: { reasonCode }. */
  COMPENSATION_ISSUED: { audience: "CUSTOMER", literacyCritical: false },
  /** MKT-1. Data: { boxCount, priceMinor }. */
  SURPLUS_BOX_OFFER: { audience: "CUSTOMER", literacyCritical: false },

  // --- Cook ---------------------------------------------------------------
  /** Data: { boxCount, forDate }. The number a cook shops against. */
  ORDER_COUNT_SET: { audience: "COOK", literacyCritical: true },
  /** Data: { boxCount, delta }. The count moved after they saw it. */
  ORDER_COUNT_CHANGED: { audience: "COOK", literacyCritical: true },
  /** D-24. Data: { readyByMinutes } — that cook's own deadline today. */
  READY_BY_REMINDER: { audience: "COOK", literacyCritical: true },
  /** COOK-10. Data: { lockAtMinutes }. */
  MENU_LOCK_DUE: { audience: "COOK", literacyCritical: true },
  UNAVAILABILITY_CONFIRMED: { audience: "COOK", literacyCritical: true },
  /** Data: { amountMinor, periodStart, periodEnd }. */
  PAYOUT_READY: { audience: "COOK", literacyCritical: true },
  /** D-2. Data: { absorbedCount, remainingAllowance }. */
  CANCELLATION_ABSORBED: { audience: "COOK", literacyCritical: true },
  /** D-24. Data: { minutesLate }. Recorded even when the route absorbed it. */
  READY_OVERRUN_RECORDED: { audience: "COOK", literacyCritical: true },

  // --- Rider --------------------------------------------------------------
  /** Data: { stopCount, firstPickupMinutes }. */
  ROUTE_READY: { audience: "RIDER", literacyCritical: true },
  /** Data: { stopCount }. The route changed after download. */
  ROUTE_CHANGED: { audience: "RIDER", literacyCritical: true },
  /** DEL-5. Data: { pendingCount }. The queue has not reached the server. */
  SYNC_PENDING: { audience: "RIDER", literacyCritical: true },
  /** MON-12. Data: { amountMinor }. */
  CASH_SETTLEMENT_DUE: { audience: "RIDER", literacyCritical: true },

  // --- Ops ----------------------------------------------------------------
  /** OPS-2. Data: { exceptionCode, boxId }. */
  EXCEPTION_RAISED: { audience: "OPS", literacyCritical: false },
  /** OPS-3. Data: { cookId, affectedBoxCount }. */
  COOK_DROPPED_OUT: { audience: "OPS", literacyCritical: false },
  /** MON-7. Data: { differenceMinor }. The books did not balance. */
  TRIAL_BALANCE_BROKEN: { audience: "OPS", literacyCritical: false },
} as const satisfies Record<string, MessageSpec>;

export type MessageCode = keyof typeof MESSAGES;

/** Reasons carried as data, never as a sentence. */
export const REASONS = {
  COOK_UNAVAILABLE: 1,
  COOK_AT_CAPACITY: 2,
  PREFERENCE_UNAVAILABLE: 3,
  DIET_MISMATCH: 4,
  OUT_OF_SERVICE_AREA: 5,
  DELIVERY_LATE: 6,
  DELIVERY_FAILED: 7,
  WRONG_BOX: 8,
} as const;

export type ReasonCode = keyof typeof REASONS;

export interface Notification {
  readonly code: MessageCode;
  /** Numbers, ids, dates and reason codes. Never a display string. */
  readonly data: Readonly<Record<string, number | string | boolean>>;
}

export function audienceOf(code: MessageCode): Audience {
  return MESSAGES[code].audience;
}

/** True when the message must survive with the words removed. */
export function mustRenderWithoutText(code: MessageCode): boolean {
  return MESSAGES[code].literacyCritical;
}
