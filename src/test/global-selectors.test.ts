import { describe, expect, it } from "vitest";
import { countries } from "@/lib/countries";
import { currencyOptions } from "@/lib/currencies";
import { unLanguages, languageOptions } from "@/lib/languages";
import { locationOptions, matchesLocation } from "@/lib/locations";
import { workGuidance, workPathways } from "@/lib/work-guidance";
import { guidance } from "@/lib/guidance";

describe("Global selector rules", () => {
  it("prioritizes all six official UN languages", () => {
    expect(unLanguages.map((option) => option.value)).toEqual([
      "Arabic",
      "Chinese",
      "English",
      "French",
      "Russian",
      "Spanish",
    ]);
    expect(languageOptions.slice(0, 6)).toEqual(unLanguages);
    expect(languageOptions.some((option) => option.value === "Swahili")).toBe(true);
    expect(new Set(languageOptions.map((option) => option.value)).size).toBe(
      languageOptions.length,
    );
    for (const option of unLanguages) {
      expect(guidance[option.value]?.complianceSteps).toHaveLength(4);
    }
  });
  it("includes ISO world currencies and preserves existing invoice codes", () => {
    const codes = currencyOptions.map((option) => option.value);
    for (const code of [
      "USD",
      "EUR",
      "KES",
      "UGX",
      "RWF",
      "JPY",
      "CNY",
      "RUB",
      "INR",
      "CHF",
      "GBP",
      "XCG",
      "ZWG",
    ])
      expect(codes).toContain(code);
    expect(codes.length).toBeGreaterThan(170);
    expect(new Set(codes).size).toBe(codes.length);
    expect(codes.every((code) => /^[A-Z]{3}$/.test(code))).toBe(true);
  });
  it("uses exactly the Region country catalog after the two location modes", () => {
    expect(locationOptions.map((option) => option.value)).toEqual([
      "All locations",
      "Remote / Online",
      ...countries,
    ]);
  });
  it.each([
    ["Nairobi · Hybrid", "Kenya"],
    ["Kigali · On-site", "Rwanda"],
    ["Kampala · On-site", "Uganda"],
  ])("matches %s to %s without treating every country as Kenya", (location, country) => {
    expect(matchesLocation(location, country)).toBe(true);
    expect(matchesLocation(location, "Canada")).toBe(false);
  });
  it("keeps remote and all-location modes distinct", () => {
    expect(matchesLocation("Global · Remote", "Remote / Online")).toBe(true);
    expect(matchesLocation("Nairobi · Online", "Remote / Online")).toBe(true);
    expect(matchesLocation("Nairobi · On-site", "Remote / Online")).toBe(false);
    expect(matchesLocation("Nairobi · On-site", "All locations")).toBe(true);
    expect(matchesLocation("Global · Remote", "Kenya")).toBe(false);
  });
  it("selects country authorities for every pathway, including remote work", () => {
    for (const pathway of workPathways) {
      expect(workGuidance("Kenya", pathway).resource.url).toBe("https://fns.immigration.go.ke/");
      expect(workGuidance("Canada", pathway).resource.url).toBe(
        "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html",
      );
      const fallback = new URL(workGuidance("Andorra", pathway).resource.url);
      expect(fallback.searchParams.get("q")).toContain("Andorra");
      expect(fallback.searchParams.get("q")).toContain("work permit");
    }
  });
});
