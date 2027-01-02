import Image from "next/image";
import { storageUrl } from "@/lib/storage";

// The sizes of a badge: large in the header, small on a card.
const sizes = {
  large: {
    pixels: 88,
    loading: "eager",
    image: "size-22",
    letter: "size-20 bg-white/20 text-3xl",
  },
  small: {
    pixels: 34,
    loading: "lazy",
    image: "size-8.5",
    letter: "size-8.5 text-lg",
  },
} as const;

type SchoolBadgeProps = {
  name: string;
  badgePath: string | null;
  size?: keyof typeof sizes;
};

export function SchoolBadge({
  name,
  badgePath,
  size = "large",
}: SchoolBadgeProps) {
  const url = badgePath && storageUrl(badgePath);
  const { pixels, loading, image, letter } = sizes[size];

  // A school without a badge gets its first letter.
  if (!url) {
    return (
      <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center rounded-full font-heading font-bold ${letter}`}
      >
        {name[0]}
      </span>
    );
  }

  return (
    <Image
      src={url}
      alt={`${name} badge`}
      width={pixels}
      height={pixels}
      loading={loading}
      className={`shrink-0 object-contain ${image}`}
    />
  );
}
