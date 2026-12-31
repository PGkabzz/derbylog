import { GlowPanel } from "@/components/shared/glow-panel";

type FixtureSchool = {
  name: string;
  colours: string[];
};

type FixtureHeaderProps = {
  home: FixtureSchool;
  away: FixtureSchool;
  dates: string;
  place: string;
};

export function FixtureHeader({
  home,
  away,
  dates,
  place,
}: FixtureHeaderProps) {
  return (
    <GlowPanel
      shape="header"
      colours={home.colours}
      awayColours={away.colours}
      className="px-0 pb-0"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 pb-6 text-center">
        <p className="font-semibold">{home.name}</p>
        <h1
          aria-label={`${home.name} against ${away.name}`}
          className="font-heading text-3xl font-bold"
        >
          VS
        </h1>
        <p className="font-semibold">{away.name}</p>
      </div>
      <div className="bg-primary/60 px-4 py-3 text-center text-sm">
        <p className="font-semibold">{dates}</p>
        <p>{place}</p>
      </div>
    </GlowPanel>
  );
}
