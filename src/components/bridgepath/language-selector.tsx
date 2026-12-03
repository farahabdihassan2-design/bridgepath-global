import { SearchSelector } from "./search-selector";
import { useBridgePath } from "./state";
import { languageGroups } from "@/lib/languages";
export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { state, setState } = useBridgePath();
  return (
    <SearchSelector
      label="Your language"
      compact={compact}
      value={state.language}
      onChange={(language) => setState((s) => ({ ...s, language }))}
      groups={languageGroups}
      searchLabel="Search languages…"
    />
  );
}
