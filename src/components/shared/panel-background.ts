// Turns school colours into the background of a GlowPanel.
export function panelBackground(colours: string[], awayColours?: string[]) {
  const [main, second] = colours;

  if (awayColours) {
    const [awayMain] = awayColours;
    return `linear-gradient(97deg, ${main} 4%, #0a0a10 50%, ${awayMain} 96%)`;
  }

  return `linear-gradient(97deg, ${main}, ${second})`;
}
