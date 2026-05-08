import { create } from 'zustand';

const useTunnelStore = create((set) => ({
  activeTunnel: null,

  setActiveTunnel: (tunnel) =>
    set({ activeTunnel: tunnel }),
}));

export default useTunnelStore;
