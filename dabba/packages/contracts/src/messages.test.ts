/**
 * D-25 — the catalogue's own invariants.
 *
 * The prose guard stops a sentence reaching this package. These tests stop
 * the subtler failure: a message aimed at someone who may not read, that
 * nobody marked as needing to work without words.
 */
import { describe, expect, it } from "vitest";
import { audienceOf, MESSAGES, type MessageCode, mustRenderWithoutText } from "./messages.js";

const codes = Object.keys(MESSAGES) as MessageCode[];

describe("the catalogue", () => {
  it("is not empty", () => {
    expect(codes.length).toBeGreaterThan(0);
  });

  it("marks every cook and rider message as needing to work without words", () => {
    // The charter's rule, enforced rather than trusted: these two audiences
    // may not read, so every message reaching them must survive with the
    // text removed.
    for (const code of codes) {
      const audience = audienceOf(code);
      if (audience === "COOK" || audience === "RIDER") {
        expect(mustRenderWithoutText(code), `${code} is sent to a ${audience}`).toBe(true);
      }
    }
  });

  it("uses codes, not sentences, for every message name", () => {
    for (const code of codes) {
      expect(code).toMatch(/^[A-Z][A-Z0-9_]*$/);
    }
  });

  it("covers every audience", () => {
    const audiences = new Set(codes.map(audienceOf));
    expect(audiences).toEqual(new Set(["CUSTOMER", "COOK", "RIDER", "OPS"]));
  });

  it("carries a message for each decision that promised the user would be told", () => {
    // D-23 said an overridden cook is always explained, never silent.
    // D-24 said a late box and an abandoned box are different things.
    expect(codes).toContain("COOK_CHANGED");
    expect(codes).toContain("BOX_LATE");
    expect(codes).toContain("BOX_NOT_DELIVERED");
    expect(codes).toContain("READY_BY_REMINDER");
  });
});
