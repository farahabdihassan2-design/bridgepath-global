import { useId, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";

export type SelectorOption = { value: string; label: string; keywords?: string[] };
export function SearchSelector({
  label,
  value,
  onChange,
  groups,
  searchLabel,
  compact = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  groups: { heading?: string; options: readonly SelectorOption[] }[];
  searchLabel: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const selected = groups
    .flatMap((group) => group.options)
    .find((option) => option.value === value);
  return (
    <div className={compact ? "min-w-0" : "field"}>
      {!compact && <span id={id}>{label}</span>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-label={compact ? label : undefined}
            aria-labelledby={compact ? undefined : id}
            aria-expanded={open}
            className={
              compact
                ? "h-[39px] max-w-40 justify-between gap-2 shadow-none"
                : "select-control h-[39px] justify-between gap-2 shadow-none"
            }
          >
            <span className="truncate">{selected?.label ?? value}</span>
            <ChevronsUpDown className="size-3 shrink-0 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-[max(280px,var(--radix-popover-trigger-width))] max-w-[calc(100vw-2rem)] p-0"
        >
          <Command>
            <CommandInput placeholder={searchLabel} aria-label={searchLabel} />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              {groups.map((group, index) => (
                <CommandGroup key={group.heading ?? index} heading={group.heading}>
                  {group.options.map((option) => (
                    <CommandItem
                      key={option.value}
                      value={option.value}
                      keywords={[option.label, ...(option.keywords ?? [])]}
                      onSelect={() => {
                        if (value !== option.value) onChange(option.value);
                        setOpen(false);
                      }}
                    >
                      <Check className={value === option.value ? "opacity-100" : "opacity-0"} />
                      {option.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
