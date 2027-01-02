import { notFound } from "next/navigation";
import { GlowPanel } from "@/components/shared/glow-panel";
import { SchoolBadge } from "@/components/shared/school-badge";
import { SportLabel } from "@/components/shared/sport-label";
import { FixtureHeader } from "@/modules/fixtures/components/fixture-header";
import { greyHigh, kingswood } from "./sample";

// Only for us: every shared part in one place. The live site shows a 404 here.
export default function UiTestPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main className="grid gap-6 pb-10">
      <section className="grid gap-4">
        <h2 className="p-4 font-heading text-xl font-bold">GlowPanel</h2>
        <GlowPanel shape="header">Header</GlowPanel>
        <GlowPanel shape="card">Card</GlowPanel>
        <GlowPanel shape="tile">Tile</GlowPanel>
        <GlowPanel shape="header" colours={kingswood}>
          One school: Kingswood
        </GlowPanel>
        <GlowPanel shape="header" colours={greyHigh} awayColours={kingswood}>
          Fixture: Grey High v Kingswood
        </GlowPanel>
      </section>

      <section className="grid gap-4">
        <h2 className="p-4 font-heading text-xl font-bold">SchoolBadge</h2>
        <div className="flex items-center gap-4 px-4">
          <SchoolBadge
            name="Kingswood"
            badgePath="badges/kingswood-college.png"
          />
          <SchoolBadge
            name="Kingswood"
            badgePath="badges/kingswood-college.png"
            size="small"
          />
          <SchoolBadge name="No badge" badgePath={null} size="small" />
        </div>
      </section>

      <section className="grid gap-4">
        <h2 className="p-4 font-heading text-xl font-bold">SportLabel</h2>
        <div className="flex gap-1.75 px-4">
          <SportLabel name="Rugby" />
          <SportLabel name="Hockey" />
          <SportLabel name="Tennis" />
        </div>
      </section>

      <section className="grid gap-4">
        <h2 className="p-4 font-heading text-xl font-bold">FixtureHeader</h2>
        <FixtureHeader
          home={{ name: "Grey High", colours: greyHigh }}
          away={{ name: "Kingswood", colours: kingswood }}
          dates="Fri 12 - Sat 13 June"
          place="Grey High School, Gqeberha"
        />
      </section>
    </main>
  );
}
