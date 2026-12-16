import { describe, expect, it } from "vitest";
import {
  InvalidConfigError,
  MissingConfigError,
  requireLocalTime,
  requireRatio,
  requireString,
} from "./index.js";

describe("config", () => {
  it("reads a required string", () => {
    expect(requireString({ A: "x" }, "A")).toBe("x");
  });

  it("refuses a missing required string", () => {
    expect(() => requireString({}, "A")).toThrow(MissingConfigError);
  });

  it("reads the allocation ceiling as a ratio", () => {
    expect(requireRatio({ ALLOCATION_CEILING: "0.80" }, "ALLOCATION_CEILING")).toBe(0.8);
  });

  it("refuses a ratio outside 0..1", () => {
    expect(() => requireRatio({ R: "1.5" }, "R")).toThrow(InvalidConfigError);
  });

  it("reads the cut-off as minutes past midnight", () => {
    expect(requireLocalTime({ CUTOFF_LOCAL_TIME: "22:00" }, "CUTOFF_LOCAL_TIME")).toBe(1320);
  });

  it("refuses a malformed time", () => {
    expect(() => requireLocalTime({ T: "25:00" }, "T")).toThrow(InvalidConfigError);
  });
});
