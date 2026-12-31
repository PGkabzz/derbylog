import { ChevronLeft, MapPin, Bell } from "lucide-react";
import { GlowPanel } from "@/components/shared/glow-panel";
import type { School } from "../queries";
import { SchoolBadge } from "./school-badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type SchoolHeaderProps = {
  school: School;
};

export function SchoolHeader({ school }: SchoolHeaderProps) {
  const colours = [
    school.mainColour,
    school.secondColour,
    school.thirdColour,
  ].filter((colour) => colour !== null);

  return (
    <GlowPanel shape="header" colours={colours}>
      <div className="mb-4 flex items-center gap-2">
        <Button asChild variant="glass" size="icon-lg" className="mr-auto">
          <Link href="/" aria-label="Back">
            <ChevronLeft className="size-5.5" />
          </Link>
        </Button>
        <Button variant="glass" size="lg">
          Follow
        </Button>
        <Button variant="glass" size="icon-lg" aria-label="Notifications">
          <Bell className="size-5" />
        </Button>
      </div>
      <div className="flex items-center gap-3.5">
        <SchoolBadge name={school.name} badgePath={school.badgePath} />
        <div>
          <h1 className="font-heading text-2xl font-bold">{school.name}</h1>
          {school.foundedYear && <p>Est. {school.foundedYear}</p>}
          <p className="flex items-center gap-1 text-sm">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {school.town}, {school.province}
          </p>
        </div>
      </div>
    </GlowPanel>
  );
}
