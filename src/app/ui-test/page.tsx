import { notFound } from "next/navigation";
import { GlowPanel } from "@/components/shared/glow-panel";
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
    </main>
  );
}
