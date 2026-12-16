import { DOMAIN_PACKAGE } from "@dabba/domain";
import { describe, expect, it } from "vitest";

describe("api wiring", () => {
  it("resolves workspace packages", () => {
    expect(DOMAIN_PACKAGE).toBe("@dabba/domain");
  });
});
