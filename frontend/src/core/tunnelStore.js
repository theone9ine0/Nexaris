import { create } from 'zustand';

const useTunnelStore = create((set) => ({
  activeTunnel: null,
  activePosition: [0, 0, 0],

  setActiveTunnel: (tunnel, position) =>
    set({ activeTunnel: tunnel, activePosition: position }),
}));

export default useTunnelStore;
