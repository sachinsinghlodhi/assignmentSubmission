import { describe, expect, it } from "vitest";
import { stableSearchKey } from "../lib/utils";

describe("stableSearchKey", () => {
  const defaults = {
    search: "",
    categories: [],
    countries: [],
    technologiesAnd: [],
    technologiesOr: [],
    technologiesNot: [],
    techCategories: [],
    techCountMin: 0,
    techCountMax: 10000,
    techSpendMin: 0,
    techSpendMax: 100000,
    categoryTechFilter: { techCategory: "", minCount: 0 },
  };

  it("empty object and full-default object produce the same key", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey(defaults, 1, 25, "domain", "asc");
    expect(key1).toBe(key2);
  });

  it("partially filled defaults still match empty", () => {
    const partial = { search: "", categories: [], techCountMin: 0 };
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey(partial, 1, 25, "domain", "asc");
    expect(key1).toBe(key2);
  });

  it("different filters produce different keys", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey({ search: "google" }, 1, 25, "domain", "asc");
    expect(key1).not.toBe(key2);
  });

  it("different page produces different key", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey({}, 2, 25, "domain", "asc");
    expect(key1).not.toBe(key2);
  });

  it("different pageSize produces different key", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey({}, 1, 50, "domain", "asc");
    expect(key1).not.toBe(key2);
  });

  it("different sortBy produces different key", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey({}, 1, 25, "company_name", "asc");
    expect(key1).not.toBe(key2);
  });

  it("different sortDir produces different key", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey({}, 1, 25, "domain", "desc");
    expect(key1).not.toBe(key2);
  });

  it("non-empty categories produce a unique key", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey(
      { categories: ["Travel"] },
      1,
      25,
      "domain",
      "asc",
    );
    expect(key1).not.toBe(key2);
  });

  it("property order in filters does not affect the key", () => {
    const a = { search: "test", categories: ["Travel"] };
    const b = { categories: ["Travel"], search: "test" };
    expect(
      stableSearchKey(a, 1, 25, "domain", "asc"),
    ).toBe(
      stableSearchKey(b, 1, 25, "domain", "asc"),
    );
  });

  it("techCountMax at default 10000 is ignored", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey({ techCountMax: 10000 }, 1, 25, "domain", "asc");
    expect(key1).toBe(key2);
  });

  it("techCountMax at non-default value is kept", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey({ techCountMax: 500 }, 1, 25, "domain", "asc");
    expect(key1).not.toBe(key2);
  });

  it("categoryTechFilter with actual values produces a unique key", () => {
    const key1 = stableSearchKey({}, 1, 25, "domain", "asc");
    const key2 = stableSearchKey(
      { categoryTechFilter: { techCategory: "Advertising", minCount: 2 } },
      1,
      25,
      "domain",
      "asc",
    );
    expect(key1).not.toBe(key2);
  });
});
