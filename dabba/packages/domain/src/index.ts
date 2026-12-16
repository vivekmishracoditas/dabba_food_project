/**
 * @dabba/domain — entities, the money type, and state machines.
 *
 * Filled story by story; see ../../../userstories/README.md for the order.
 *   BE-001  money primitives            done
 *   BE-005  dietary profiles
 *   BE-006  subscriptions and boxes
 *   BE-018  meal order lifecycle
 */
export * from "./money.js";

/** Proves workspace resolution end to end; asserted by the api wiring test. */
export const DOMAIN_PACKAGE = "@dabba/domain";
