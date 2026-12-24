import { create } from "zustand";

type WindowsState = {
    openedWindow: string | null;
    openWindow: (name: string) => void;
    closeWindow: () => void;
};

export const useWindows = create<WindowsState>((set) => ({
    openedWindow: "welcome",
    openWindow: (name) => set({ openedWindow: name }),
    closeWindow: () => set({ openedWindow: null }),
}));