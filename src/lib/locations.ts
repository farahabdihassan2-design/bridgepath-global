import { countries, countryAliases } from "./countries";
export const locationOptions = ["All locations", "Remote / Online", ...countries].map((value) => ({
  value,
  label: value,
  keywords: countryAliases[value] ?? [],
}));
// Existing illustrative city labels are preserved; country inference is explicit.
export function matchesLocation(location: string, selected: string) {
  if (selected === "All locations") return true;
  if (selected === "Remote / Online") return /Remote|Online/i.test(location);
  const cityCountries: Record<string, string> = {
    Nairobi: "Kenya",
    Kigali: "Rwanda",
    Kampala: "Uganda",
  };
  return location
    .split(" · ")
    .some((part) => part === selected || cityCountries[part] === selected);
}
