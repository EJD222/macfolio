"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { Suspense, useEffect } from "react";
import { Intro } from "@/components/boot/Intro";
import { LockScreen } from "@/components/boot/LockScreen";
import { hasUnlocked, useDesktop } from "@/store/desktop";

/**
 * The intro and lock screen that sit on top of the desktop. A first visit to
 * "/" plays them; deep links go straight to their window.
 */
export function BootGate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense>
        <BootOverlay />
      </Suspense>
      <BehindOverlay>{children}</BehindOverlay>
    </>
  );
}

function BehindOverlay({ children }: { children: React.ReactNode }) {
  const locked = useDesktop((s) => s.stage === "intro" || s.stage === "lock");
  return (
    <div inert={locked} className="contents">
      {children}
    </div>
  );
}

function BootOverlay() {
  const pathname = usePathname();
  const stage = useDesktop((s) => s.stage);
  const setStage = useDesktop((s) => s.setStage);

  useEffect(() => {
    if (useDesktop.getState().stage !== null) return;
    setStage(!hasUnlocked() && pathname === "/" ? "intro" : "desktop");
  }, [pathname, setStage]);

  if (stage === null) {
    return pathname === "/" ? <div data-boot-cover className="fixed inset-0 z-50 bg-white" /> : null;
  }

  return (
    <AnimatePresence>
      {stage !== "desktop" && (
        <motion.div
          key={stage}
          className="fixed inset-0 z-50 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {stage === "intro" ? (
            <Intro onOpen={() => setStage("lock")} />
          ) : (
            <LockScreen onUnlock={() => setStage("desktop")} />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
