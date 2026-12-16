// The chosen sidekick: the LED matrix dither blob, without the drips, with the agent layer on top.
Jarvis.register(Jarvis.ditherKit({
  id: 'sidekick', label: 'Sidekick', matrix: true, pixel: 1.3, glow: 0.55, speed: 80,
  pal: [[5, 20, 13], [15, 101, 62], [34, 197, 94], [134, 239, 172], [240, 255, 244]],
  plugin: (kit) => Jarvis.agentPlugin?.(kit) ?? null,
}));
