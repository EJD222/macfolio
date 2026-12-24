"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { DesktopFolder } from "@/components/icons/Folder";
import { useDesktop } from "@/store/desktop";

export default function DesktopIcons() {
  const openWelcome = useDesktop((s) => s.openWelcome);
  const canDrag = useSyncExternalStore(watchLayout, isWide, () => false);
  const bounds = useRef<HTMLDivElement>(null);

  const items = [
    { label: "Full Stack", href: "/work", icon: <DesktopFolder className="w-18" /> },
    { label: "AI", href: "/work/ai", icon: <DesktopFolder className="w-18" /> },
    { label: "Designs", href: "/designs", icon: <DesktopFolder className="w-18" /> },
    { label: "Resume.pdf", href: "/resume", icon: <PdfIcon /> },
    { label: "welcome.txt", href: "/", icon: <TextIcon />, onClick: openWelcome },
  ];

  return (
    <nav
      aria-label="Desktop"
      className="flex flex-wrap justify-center gap-x-3 gap-y-5 lg:absolute lg:top-12 lg:left-8 lg:w-26 lg:flex-col lg:items-center"
    >
      {/* Where icons can be dropped: below the menu bar, above the dock. */}
      <div ref={bounds} aria-hidden className="pointer-events-none fixed inset-x-0 top-8 bottom-24" />
      {items.map((item) => (
        // Remounting on a layout change puts a moved icon back in the stack.
        <DraggableIcon key={`${item.label}-${canDrag}`} canDrag={canDrag} bounds={bounds}>
          <Link
            href={item.href}
            onClick={item.onClick}
            draggable={false}
            className="group flex w-24 flex-col items-center gap-1.5 rounded-lg p-1 text-xs font-semibold text-white transition-colors select-none hover:bg-white/20"
          >
            <span className="flex h-15 items-end justify-center transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none">
              {item.icon}
            </span>
            {item.label}
          </Link>
        </DraggableIcon>
      ))}
    </nav>
  );
}

const wide = "(min-width: 1024px)";
const isWide = () => window.matchMedia(wide).matches;

function watchLayout(onChange: () => void) {
  const query = window.matchMedia(wide);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type DraggableIconProps = {
  canDrag: boolean;
  bounds: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
};

function DraggableIcon({ canDrag, bounds, children }: DraggableIconProps) {
  // Letting go after a drag also fires a click, which must not open the icon.
  const dragged = useRef(false);
  const reset = () => {
    dragged.current = false;
  };

  return (
    <motion.div
      className="relative"
      drag={canDrag}
      dragConstraints={bounds}
      dragElastic={0}
      dragMomentum={false}
      whileDrag={{ zIndex: 5 }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onPointerDownCapture={reset}
      onKeyDownCapture={reset}
      onClickCapture={(event) => {
        if (!dragged.current) return;
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      {children}
    </motion.div>
  );
}

const page = "M3 0H31L43 12V60Q43 62 40 62H3Q0 62 0 59V3Q0 0 3 0Z";

function PdfIcon() {
  return (
    <svg viewBox="0 0 44 62" className="h-15.5" aria-hidden>
      <path d={page} fill="#fff" />
      <path d="M31 0L43 12H33Q31 12 31 10Z" fill="#d5dcf0" />
      <rect x="-3" y="34" width="34" height="16" rx="3" fill="#e5484d" />
      <text x="14" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
        PDF
      </text>
    </svg>
  );
}

function TextIcon() {
  return (
    <svg viewBox="0 0 44 62" className="h-15.5" aria-hidden>
      <path d={page} fill="#fff" />
      <path d="M31 0L43 12H33Q31 12 31 10Z" fill="#d5dcf0" />
      {[22, 29, 36].map((y) => (
        <rect key={y} x="7" y={y} width="30" height="2.5" rx="1" fill="#aab6d6" />
      ))}
      <rect x="7" y="43" width="20" height="2.5" rx="1" fill="#aab6d6" />
    </svg>
  );
}
