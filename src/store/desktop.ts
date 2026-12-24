import { create } from "zustand";

/** `null` until the client has checked whether this visit is already unlocked. */
export type BootStage = null | "intro" | "lock" | "desktop";

const UNLOCKED_KEY = "ejd-unlocked";

export function hasUnlocked() {
  return sessionStorage.getItem(UNLOCKED_KEY) === "1";
}

type DesktopState = {
  stage: BootStage;
  welcomeOpen: boolean;
  maximized: boolean;
  setStage: (stage: BootStage) => void;
  openWelcome: () => void;
  closeWelcome: () => void;
  toggleMaximized: () => void;
};

export const useDesktop = create<DesktopState>()((set) => ({
  stage: null,
  welcomeOpen: true,
  maximized: false,
  setStage: (stage) => {
    if (stage === "desktop") sessionStorage.setItem(UNLOCKED_KEY, "1");
    if (stage === "lock" || stage === "intro") sessionStorage.removeItem(UNLOCKED_KEY);
    set({ stage });
  },
  openWelcome: () => set({ welcomeOpen: true }),
  closeWelcome: () => set({ welcomeOpen: false }),
  toggleMaximized: () => set((state) => ({ maximized: !state.maximized })),
}));
