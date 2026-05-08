import { create } from 'zustand';

const useOSStore = create((set) => ({
  // 🎮 GAME STATE
  focusedGame: null,
  hoveredGame: null,

  // 🌌 WORLD STATE
  environment: 'NEUTRAL', // NEUTRAL | ARCADE | DARK | DREAM | CYBER

  // 🎬 TRANSITION STATE
  enteringGame: false,

  // 🧠 ACTIONS
  setFocusedGame: (game) =>
    set({
      focusedGame: game,
      enteringGame: true,
      environment: getEnvironmentFromGame(game),
    }),

  clearFocus: () =>
    set({
      focusedGame: null,
      enteringGame: false,
      environment: 'NEUTRAL',
    }),

  setHoveredGame: (game) =>
    set({ hoveredGame: game }),
}));

function getEnvironmentFromGame(game) {
  if (!game) return 'NEUTRAL';

  switch (game.system) {
    case 'PS1':
      return 'DARK';
    case 'SNES':
      return 'DREAM';
    case 'ARCADE':
      return 'ARCADE';
    case 'DC':
      return 'CYBER';
    default:
      return 'NEUTRAL';
  }
}

export default useOSStore;
