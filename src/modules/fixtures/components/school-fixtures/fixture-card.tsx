import { SchoolBadge } from "@/components/shared/school-badge";
import { SportLabel } from "@/components/shared/sport-label";
import type { Fixture } from "../../queries";
import { fixtureDates, opponent, sportNames } from "../../utils";

type FixtureCardProps = {
  fixture: Fixture;
  slug: string;
};

export function FixtureCard({ fixture, slug }: FixtureCardProps) {
  const { school, place } = opponent(fixture, slug);

  return (
    <li className="pt-3.5 pb-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-destructive"
        />
        {fixtureDates(fixture.startDate, fixture.endDate)}
      </p>
      <div className="mt-2.5 flex items-center gap-2.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-input/55">
          <SchoolBadge
            name={school.name}
            badgePath={school.badgePath}
            size="small"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="leading-5 font-semibold">{school.name}</p>
          <p className="mt-0.5 flex flex-wrap gap-x-1.75">
            {sportNames(fixture).map((name) => (
              <SportLabel key={name} name={name} />
            ))}
          </p>
        </div>
        <span className="rounded-full bg-primary px-2.5 py-0.75 text-xs font-semibold text-primary-foreground">
          {place}
        </span>
      </div>
    </li>
  );
}
