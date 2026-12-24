"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { create } from "zustand";

const useToast = create<{ message: string | null }>()(() => ({ message: null }));

/** A small notification, used to say when something is still a placeholder. */
export function toast(message: string) {
  useToast.setState({ message });
}

export function Toaster() {
  const message = useToast((s) => s.message);

  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => useToast.setState({ message: null }), 3500);
    return () => clearTimeout(id);
  }, [message]);

  return (
    <div role="status" className="pointer-events-none fixed top-11 right-3 z-60">
      <AnimatePresence>
        {message && (
          <motion.p
            className="max-w-72 rounded-2xl border bg-white/95 px-4 py-3 text-[13px] text-ink shadow-xl"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
