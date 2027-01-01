import type { School } from "@/modules/schools/queries";
import { AtAGlance } from "./at-a-glance";

type SchoolOverviewProps = {
  school: School;
};

export function SchoolOverview({ school }: SchoolOverviewProps) {
  return (
    <div className="grid gap-3 px-2 py-4">
      <AtAGlance school={school} />
    </div>
  );
}
