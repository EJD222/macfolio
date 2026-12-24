"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Draggable } from "@/components/Draggable";
import { WindowContext } from "@/components/Window";
import { cn } from "@/lib/utils";
import { useDesktop } from "@/store/desktop";

const sizes = {
  large: "lg:h-[min(680px,calc(100dvh-96px))] lg:max-w-280",
  small: "lg:h-[min(490px,calc(100dvh-96px))] lg:max-w-150",
};

type Props = {
  label: string;
  size?: keyof typeof sizes;
  children: React.ReactNode;
};

/**
 * A window that belongs to a URL. It floats over the blurred desktop, and
 * closing it plays the exit animation before going back to "/".
 */
export default function AppWindow({ label, size = "large", children }: Props) {
  const router = useRouter();
  const maximized = useDesktop((s) => s.maximized);
  const toggleMaximized = useDesktop((s) => s.toggleMaximized);
  const [closing, setClosing] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setClosing(true), []);
  const controls = useMemo(() => ({ close, maximize: toggleMaximized }), [close, toggleMaximized]);

  // Next.js keeps hidden routes mounted, so reset when this one is hidden.
  useLayoutEffect(() => () => setClosing(false), []);

  useEffect(() => {
    dialog.current?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) close();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close]);

  return (
    <div className="fixed inset-x-0 top-8 bottom-0 z-40 flex items-center justify-center p-2 lg:top-0 lg:p-4">
      <motion.div
        aria-hidden
        onClick={close}
        className="absolute inset-0 bg-black/40 backdrop-blur-[10px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: closing ? 0 : 1 }}
      />
      <Draggable
        locked={maximized}
        className={cn("relative size-full", maximized ? "lg:max-h-none lg:max-w-none" : sizes[size])}
      >
        <motion.div
          ref={dialog}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className="size-full outline-none"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={closing ? { opacity: 0, scale: 0.92, y: 24 } : { opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
          onAnimationComplete={() => {
            if (closing) router.push("/");
          }}
        >
          <WindowContext value={controls}>{children}</WindowContext>
        </motion.div>
      </Draggable>
    </div>
  );
}
