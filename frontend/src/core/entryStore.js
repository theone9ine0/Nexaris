import { create } from 'zustand';

const useEntryStore = create((set) => ({
  activeTunnel: null,
  entering: false,

  enterTunnel: (tunnel) =>
    set({
      activeTunnel: tunnel,
      entering: true,
    }),

  exitTunnel: () =>
    set({
      activeTunnel: null,
      entering: false,
    }),
}));

export default useEntryStore;
