import Link from "next/link";
import { cn } from "@/lib/utils";

type Tab = {
  value: string;
  label: string;
};

type PageTabsProps = {
  label: string;
  tabs: Tab[];
  active?: string | string[];
};

export function PageTabs({ label, tabs, active }: PageTabsProps) {
  const current = tabs.find((tab) => tab.value == active) ?? tabs[0];

  return (
    <nav aria-label={label} className="flex gap-6 overflow-x-auto px-4 pt-2">
      {tabs.map((tab) => (
        <Link
          key={tab.value}
          href={`?tab=${tab.value}`}
          replace
          scroll={false}
          aria-current={tab === current ? "page" : undefined}
          className={cn(
            "flex h-12 shrink-0 items-center border-b-3 border-transparent font-heading text-lg font-bold text-muted-foreground",
            tab === current && "border-primary text-foreground",
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
