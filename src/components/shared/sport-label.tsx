import { HockeyIcon, RugbyIcon, TennisIcon } from "./sport-icons";

// The icon of each sport. A new sport needs an icon and a line here.
const icons: Record<string, typeof RugbyIcon | undefined> = {
  Rugby: RugbyIcon,
  Hockey: HockeyIcon,
  Tennis: TennisIcon,
};

// The name of a sport with its icon. A sport without an icon shows only its name.
export function SportLabel({ name }: { name: string }) {
  const Icon = icons[name];

  return (
    <span className="flex items-center gap-0.75 text-[0.8125rem] leading-4.5 text-muted-foreground">
      {Icon && <Icon aria-hidden="true" className="size-3 opacity-65" />}
      {name}
    </span>
  );
}
