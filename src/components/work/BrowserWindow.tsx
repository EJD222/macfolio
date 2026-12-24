"use client";

import { Tabs } from "@base-ui/react/tabs";
import { ArrowLeft, ArrowRight, EllipsisVertical, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { Fragment, useState } from "react";
import { useTitleBarDrag } from "@/components/Draggable";
import { TrafficLights, WindowShell } from "@/components/Window";

type Props = {
  path: string[];
  /** Where the back arrow goes. */
  backHref: string;
  tabs: { label: string; content: React.ReactNode }[];
};

export function BrowserWindow({ path, backHref, tabs }: Props) {
  const router = useRouter();
  const startDrag = useTitleBarDrag();
  // Changing the key remounts the page, which is what "reload" looks like.
  const [reloads, setReloads] = useState(0);

  return (
    <WindowShell>
      <Tabs.Root defaultValue={tabs[0].label} className="flex min-h-0 flex-1 flex-col">
        <div
          onPointerDown={startDrag}
          className="flex h-11 shrink-0 items-end gap-2 bg-[#e3e3e8] pr-2 pl-4.5 select-none lg:touch-none"
        >
          <div className="mr-4 self-center">
            <TrafficLights />
          </div>
          <Tabs.List className="flex min-w-0 flex-1 gap-1">
            {tabs.map((tab) => (
              <Tabs.Tab
                key={tab.label}
                value={tab.label}
                className="flex h-9 min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-t-[10px] px-3.5 text-xs text-neutral-500 data-active:bg-white data-active:text-ink sm:max-w-63"
              >
                <span className="size-3 shrink-0 rounded-[3px] bg-navy" />
                <span className="truncate">{tab.label}</span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </div>

        <div className="flex h-[43px] shrink-0 items-center gap-4 border-b px-4.5">
          <button type="button" onClick={() => router.push(backHref)} aria-label="Back" className="cursor-pointer">
            <ArrowLeft className="size-4.5" />
          </button>
          <ArrowRight className="size-4.5 text-neutral-300" aria-hidden />
          <button type="button" onClick={() => setReloads((n) => n + 1)} aria-label="Reload" className="cursor-pointer">
            <RotateCw className="size-4" />
          </button>
          <p className="flex h-7 min-w-0 flex-1 items-center gap-2 truncate rounded-full bg-panel px-4.5 text-[13px] text-neutral-500">
            {path.map((part, index) => (
              <Fragment key={part}>
                {index > 0 && <span aria-hidden>/</span>}
                <span>{part}</span>
              </Fragment>
            ))}
          </p>
          <EllipsisVertical className="size-4 shrink-0" aria-hidden />
        </div>

        {tabs.map((tab) => (
          <Tabs.Panel key={`${tab.label}-${reloads}`} value={tab.label} className="min-h-0 flex-1 overflow-y-auto">
            {tab.content}
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </WindowShell>
  );
}
