import Image from "next/image";
import { storageUrl } from "@/lib/storage";

type SchoolBadgeProps = {
  name: string;
  badgePath: string | null;
};

export function SchoolBadge({ name, badgePath }: SchoolBadgeProps) {
  const url = badgePath && storageUrl(badgePath);

  // A school without a badge gets its first letter.
  if (!url) {
    return (
      <span
        aria-hidden="true"
        className="grid size-20 shrink-0 place-items-center rounded-full bg-white/20 font-heading text-3xl font-bold"
      >
        {name[0]}
      </span>
    );
  }

  return (
    <Image
      src={url}
      alt={`${name} badge`}
      width={88}
      height={88}
      className="size-22 shrink-0 object-contain"
    />
  );
}
