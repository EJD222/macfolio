"use client";

import { motion, useDragControls, useMotionValue } from "motion/react";
import { createContext, useContext, useEffect, useRef } from "react";

const DragContext = createContext<((event: React.PointerEvent) => void) | undefined>(undefined);

/** Put the returned handler on a title bar to drag the window around it. */
export function useTitleBarDrag() {
  return useContext(DragContext);
}

type Props = {
  className?: string;
  /** Holds the window in its original place, e.g. while it is full screen. */
  locked?: boolean;
  children: React.ReactNode;
};

export function Draggable({ className, locked, children }: Props) {
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const bounds = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!locked) return;
    x.set(0);
    y.set(0);
  }, [locked, x, y]);

  function start(event: React.PointerEvent) {
    // Buttons and tabs in the title bar keep working, and the stacked mobile
    // layout stays put.
    if (locked || event.button !== 0) return;
    if ((event.target as Element).closest("button, a, input")) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    event.preventDefault();
    controls.start(event);
  }

  return (
    <>
      {/* The area a window can be dragged in: everything under the menu bar. */}
      <div ref={bounds} aria-hidden className="pointer-events-none fixed inset-x-0 top-8 bottom-0" />
      <motion.div
        className={className}
        style={{ x, y }}
        drag={!locked}
        dragControls={controls}
        dragListener={false}
        dragConstraints={bounds}
        dragElastic={0}
        dragMomentum={false}
      >
        <DragContext value={start}>{children}</DragContext>
      </motion.div>
    </>
  );
}
