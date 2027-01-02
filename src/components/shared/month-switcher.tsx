import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type MonthSwitcherProps = {
  month: string;
  previousHref: string;
  nextHref: string;
};

export function MonthSwitcher({
  month,
  previousHref,
  nextHref,
}: MonthSwitcherProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      <Button
        asChild
        variant="secondary"
        size="icon-lg"
        className="rounded-full"
      >
        <Link
          href={previousHref}
          replace
          scroll={false}
          aria-label="Previous month"
        >
          <ChevronLeft className="size-4.5" />
        </Link>
      </Button>
      <h2
        aria-live="polite"
        className="w-44 text-center font-heading text-xl font-bold"
      >
        {month}
      </h2>
      <Button
        asChild
        variant="secondary"
        size="icon-lg"
        className="rounded-full"
      >
        <Link href={nextHref} replace scroll={false} aria-label="Next month">
          <ChevronRight className="size-4.5" />
        </Link>
      </Button>
    </div>
  );
}
