"use client";

import { createContext, useContext } from "react";
import { useTitleBarDrag } from "@/components/Draggable";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type WindowControls = { close?: () => void; maximize?: () => void };

/** Lets a window inside an `AppWindow` close itself without passing props down. */
export const WindowContext = createContext<WindowControls>({});

export function TrafficLights({ onClose }: { onClose?: () => void }) {
  const controls = useContext(WindowContext);
  const close = onClose ?? controls.close;
  const dot = "size-3 rounded-full enabled:cursor-pointer enabled:hover:brightness-90";

  return (
    <div className="flex shrink-0 gap-2">
      <button type="button" onClick={close} aria-label="Close window" className={cn(dot, "bg-[#ff5f57]")} />
      <button type="button" onClick={close} aria-label="Minimise window" className={cn(dot, "bg-[#febc2e]")} />
      <button
        type="button"
        onClick={controls.maximize}
        disabled={!controls.maximize}
        aria-label="Toggle full screen"
        className={cn(dot, "bg-[#28c840]")}
      />
    </div>
  );
}

/** The rounded white shell every window shares. */
export function WindowShell({ className, ...props }: React.ComponentProps<typeof Card>) {
  return (
    <Card
      className={cn("size-full min-h-0 gap-0 rounded-[14px] bg-white py-0 text-ink shadow-2xl ring-0", className)}
      {...props}
    />
  );
}

type WindowProps = {
  title: string;
  className?: string;
  bodyClassName?: string;
  onClose?: () => void;
  /** Extra control on the right of the title bar. */
  action?: React.ReactNode;
  children: React.ReactNode;
};

export default function Window({ title, className, bodyClassName, onClose, action, children }: WindowProps) {
  const startDrag = useTitleBarDrag();

  return (
    <WindowShell className={className}>
      <div
        onPointerDown={startDrag}
        className="relative flex h-[45px] shrink-0 items-center justify-between gap-3 border-b px-4.5 select-none lg:touch-none"
      >
        <TrafficLights onClose={onClose} />
        <h2 className="pointer-events-none absolute inset-x-24 truncate text-center text-[13px] font-semibold">
          {title}
        </h2>
        {action && <div className="relative">{action}</div>}
      </div>
      <div className={cn("min-h-0 flex-1 overflow-y-auto", bodyClassName)}>{children}</div>
    </WindowShell>
  );
}
