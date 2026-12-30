import { create } from "zustand";
import { fetchBodies, createBody } from "./bodies.api";

export const useBodiesStore = create((set) => ({
  bodies: [],
  receivedAt: 0,
  loadBodies: async () => {
    const bodies = await fetchBodies();
    set({ bodies });
  },
  createBody: async (newBody) => {
    await createBody(newBody);
  },
  setBodies: (bodies) => set({ bodies, receivedAt: performance.now() }),
}));
