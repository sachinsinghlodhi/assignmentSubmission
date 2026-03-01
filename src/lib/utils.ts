import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Produces a stable cache key for a set of search parameters.
 * Strips empty strings, empty arrays, zero-valued defaults, and
 * the default categoryTechFilter so that logically identical
 * requests always produce the same key.
 */
export function stableSearchKey(
  filters: Record<string, unknown>,
  page: number,
  pageSize: number,
  sortBy: string,
  sortDir: string,
): string {
  const cleaned: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(filters)) {
    if (v === undefined || v === null || v === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (typeof v === "number" && v === 0) continue;
    if (k === "techCountMax" && v === 10000) continue;
    if (k === "techSpendMax" && v === 100000) continue;
    if (
      k === "categoryTechFilter" &&
      typeof v === "object" &&
      v !== null &&
      (!("techCategory" in v) ||
        !(v as Record<string, unknown>).techCategory) &&
      (!("minCount" in v) || (v as Record<string, unknown>).minCount === 0)
    )
      continue;
    cleaned[k] = v;
  }

  const keys = Object.keys(cleaned).sort();
  const sorted: Record<string, unknown> = {};
  for (const k of keys) sorted[k] = cleaned[k];

  return JSON.stringify({ f: sorted, p: page, ps: pageSize, sb: sortBy, sd: sortDir });
}
