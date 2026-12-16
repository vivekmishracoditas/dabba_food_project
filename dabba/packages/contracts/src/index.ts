/**
 * @dabba/contracts — the shapes crossing the wire.
 *
 * Nothing in this package carries display prose: see D-25 and the prose guard
 * in tools/check-boundaries.mjs. The server sends codes and data; every word
 * the user reads is chosen by the client, in the user's own language.
 */
export * from "./messages.js";

/** Proves workspace resolution end to end. */
export const CONTRACTS_PACKAGE = "@dabba/contracts";
