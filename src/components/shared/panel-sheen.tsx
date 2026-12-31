// The sheen: see-through diagonal stripes on top of a GlowPanel. Only decoration.
export function PanelSheen() {
  return (
    <svg
      viewBox="0 0 390 230"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 size-full fill-white"
    >
      <path fillOpacity="0.05" d="M176 0h70l-129 230H47z" />
      <path fillOpacity="0.08" d="M286 0h34L191 230h-34z" />
      <path fillOpacity="0.06" d="M352 0h38v96l-75 134h-92z" />
    </svg>
  );
}
