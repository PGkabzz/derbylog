"use client";

import { ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type FilterSelectProps = {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  // The first line, such as "All sports". Leave it out when one must be chosen.
  all?: string;
};

// One filter box. It saves the choice in the address, such as ?sport=rugby.
export function FilterSelect({ label, name, options, all }: FilterSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const value = searchParams.get(name) ?? "";
  const chosen = options.find((option) => option.value === value);

  function choose(newValue: string) {
    const params = new URLSearchParams(searchParams);

    if (newValue) {
      params.set(name, newValue);
    } else {
      params.delete(name);
    }

    router.replace(`${pathname}?${params}`, { scroll: false });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={chosen ? `${label}: ${chosen.label}` : label}
        className="relative flex h-10 flex-auto cursor-pointer items-center justify-between gap-0.5 rounded-lg border-[1.5px] border-input pr-1.5 pl-2.5 text-sm font-medium whitespace-nowrap outline-none after:absolute after:inset-x-0 after:-inset-y-1 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {chosen?.label ?? label}
        <ChevronDown className="size-4.5 shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup
          value={chosen?.value ?? ""}
          onValueChange={choose}
        >
          {all && <DropdownMenuRadioItem value="">{all}</DropdownMenuRadioItem>}
          {options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
