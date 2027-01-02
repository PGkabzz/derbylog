import { MonthSwitcher } from "@/components/shared/month-switcher";
import { getFixturesBySchool } from "../../queries";
import { FixtureCard } from "./fixture-card";
import { FixtureFilters } from "./fixture-filters";

export async function SchoolFixtures({ slug }: { slug: string }) {
  const fixtures = await getFixturesBySchool(slug);

  return (
    <div className="grid gap-2 py-4">
      <FixtureFilters />
      <MonthSwitcher
        month="June"
        previousHref="?tab=fixtures&month=5"
        nextHref="?tab=fixtures&month=7"
      />
      <ul className="mx-2 divide-y rounded-card bg-card px-4 shadow-xs">
        {fixtures.map((fixture) => (
          <FixtureCard key={fixture.id} fixture={fixture} slug={slug} />
        ))}
      </ul>
    </div>
  );
}
