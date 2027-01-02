"use client";

import { ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type FilterSelectProps = {
  label: string;
  name: string;
  options: { value: string; label: string }[];
};

// One filter box. It saves the choice in the address, such as ?sport=rugby.
export function FilterSelect({ label, name, options }: FilterSelectProps) {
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
    <div className="relative flex h-12 flex-auto items-center">
      <span
        aria-hidden="true"
        className="flex h-10 w-full items-center justify-between gap-0.5 rounded-lg border-[1.5px] border-input pr-1.5 pl-2.5 text-sm font-medium whitespace-nowrap"
      >
        {chosen?.label ?? label}
        <ChevronDown className="size-4.5 shrink-0" />
      </span>
      {/* The real select is invisible and lies on top, so a phone opens its own list. */}
      <select
        aria-label={label}
        value={chosen?.value ?? ""}
        onChange={(event) => choose(event.target.value)}
        className="absolute inset-0 w-full cursor-pointer opacity-0"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
