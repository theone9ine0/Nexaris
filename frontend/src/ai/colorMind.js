import { COLORS } from '../core/colorSystem';

export function interpretColorState(tunnel, game = null) {
  const base = COLORS[tunnel];

  const moodMap = {
    RED: {
      voice: 'intense',
      suggestion: 'combat / action / challenge',
    },
    PURPLE: {
      voice: 'evolving',
      suggestion: 'progression / upgrades / RPG systems',
    },
    BLUE: {
      voice: 'reflective',
      suggestion: 'story / memory / emotional gameplay',
    },
    GREEN: {
      voice: 'calm',
      suggestion: 'exploration / relaxation',
    },
  };

  return {
    color: base.hex,
    intensity: base.intensity,
    meaning: moodMap[tunnel],
    gameHint: game?.title || null,
  };
}
