import { cn } from "@/lib/utils";
import { panelBackground } from "./panel-background";
import { PanelSheen } from "./panel-sheen";

// The shapes from our design. Change one here and it changes on every screen.
const shapes = {
  header: "rounded-b-card px-4 pt-16 pb-6",
  card: "rounded-card p-4",
  tile: "size-22 rounded-picture p-3",
};

type GlowPanelProps = {
  children: React.ReactNode;
  shape: keyof typeof shapes;
  className?: string;
  colours?: string[];
  awayColours?: string[];
};

export function GlowPanel({
  children,
  shape,
  className,
  colours,
  awayColours,
}: GlowPanelProps) {
  const background = colours
    ? panelBackground(colours, awayColours)
    : undefined;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-primary panel-blue text-primary-foreground",
        shapes[shape],
        className,
      )}
      style={{ backgroundImage: background }}
    >
      <PanelSheen />
      <div className="relative">{children}</div>
    </div>
  );
}
