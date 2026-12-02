import { create } from "zustand";

interface MacBookStore {
  color: string;
  setColor: (color: string) => void;

  scale: number;
  setScale: (scale: number) => void;

  reset: () => void;

  texture: string;
  setTexture: (texture: string) => void;
}

const useMacBookStore = create<MacBookStore>((set) => ({
  color: "#2e2c2e",
  setColor: (color) => set({ color }),

  scale: 0.08,
  setScale: (scale) => set({ scale }),

  reset: () => set({ color: "#2e2c2e", scale: 0.08, texture: "/videos/feature-1.mp4" }),
  texture: "/videos/feature-1.mp4",
  setTexture: (texture) => set({ texture })
}));

export default useMacBookStore;