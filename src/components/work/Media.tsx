"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/Toast";
import { cn } from "@/lib/utils";

export function useCarousel(count: number) {
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((current) => (current + by + count) % count);
  return { index, setIndex, previous: () => step(-1), next: () => step(1) };
}

export function CarouselArrows({ previous, next }: { previous: () => void; next: () => void }) {
  const style =
    "absolute top-1/2 flex size-9 md:size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm hover:scale-105";

  return (
    <>
      <button type="button" onClick={previous} aria-label="Previous" className={cn(style, "left-2 md:left-4")}>
        <ChevronLeft className="size-4" />
      </button>
      <button type="button" onClick={next} aria-label="Next" className={cn(style, "right-2 md:right-4")}>
        <ChevronRight className="size-4" />
      </button>
    </>
  );
}

export function Screenshots({ count }: { count: number }) {
  const { index, previous, next } = useCarousel(count);

  return (
    <div className="relative flex h-97 items-center justify-center rounded-[14px] bg-panel text-[13px] text-neutral-500">
      <span aria-live="polite">
        Screenshot {index + 1} of {count}
      </span>
      <CarouselArrows previous={previous} next={next} />
    </div>
  );
}

export function DemoVideo() {
  return (
    <div className="flex h-124 items-center justify-center rounded-[14px] bg-[#1f2030]">
      <button
        type="button"
        onClick={() => toast("Placeholder: the demo video isn't added yet.")}
        aria-label="Play demo video"
        className="flex size-18 cursor-pointer items-center justify-center rounded-full bg-white text-navy hover:scale-105"
      >
        <Play className="size-6 translate-x-0.5 fill-current" />
      </button>
    </div>
  );
}

export function Redirect({ href }: { href: string | null }) {
  return (
    <div className="flex h-100 flex-col items-center rounded-[14px] bg-panel pt-27.5 text-center">
      <span className="flex size-20 items-center justify-center rounded-[20px] bg-navy text-white">
        <ArrowUpRight className="size-8" />
      </span>
      <h2 className="mt-8 font-display text-[30px] font-semibold">See it live</h2>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="mt-3 text-sm text-link underline">
          Open the live site
        </a>
      ) : (
        <p className="mt-3 text-sm text-neutral-500">[Live site link]</p>
      )}
    </div>
  );
}
