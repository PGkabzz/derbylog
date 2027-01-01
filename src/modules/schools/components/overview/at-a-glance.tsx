import { SectionCard } from "@/components/shared/section-card";
import { schoolColours } from "@/modules/schools/colours";
import type { School } from "@/modules/schools/queries";

type AtAGlanceProps = {
  school: School;
};

export function AtAGlance({ school }: AtAGlanceProps) {
  return (
    <SectionCard title="At a glance">
      <dl className="mt-2 divide-y">
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-sm text-muted-foreground">School colours</dt>
          <dd className="flex gap-1.5">
            {schoolColours(school).map((colour) => (
              <span
                key={colour}
                className="size-5.5 rounded-full border border-input"
                style={{ backgroundColor: colour }}
              />
            ))}
          </dd>
        </div>
        {school.motto && (
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-sm text-muted-foreground">Motto</dt>
            <dd className="text-right font-script text-xl font-bold [-webkit-text-stroke:0.3px]">
              {school.motto}
            </dd>
          </div>
        )}
      </dl>
    </SectionCard>
  );
}
