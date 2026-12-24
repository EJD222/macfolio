"use client";

import { CarouselArrows, useCarousel } from "@/components/work/Media";
import Window from "@/components/Window";
import { cn } from "@/lib/utils";

const photos = [1, 2, 3, 4];

export function PhotoViewer({ title }: { title: string }) {
  const { index, setIndex, previous, next } = useCarousel(photos.length);

  return (
    <Window title={title} bodyClassName="flex flex-col">
      <div
        className="relative flex min-h-60 flex-1 items-center justify-center bg-panel px-14 py-5"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") previous();
          if (event.key === "ArrowRight") next();
        }}
      >
        <div className="flex size-full max-w-175 items-center justify-center rounded-[10px] bg-tile text-[13px] text-neutral-500">
          Logo, poster or mockup
        </div>
        <CarouselArrows previous={previous} next={next} />
      </div>
      <div className="shrink-0 px-4 py-4 text-center">
        <ul className="flex justify-center gap-2.5">
          {photos.map((photo, i) => (
            <li key={photo}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Image ${photo}`}
                aria-current={i === index}
                className={cn(
                  "h-16.5 w-18 cursor-pointer rounded-lg border-[3px] border-transparent bg-tile text-xs text-neutral-500 sm:w-24.5",
                  i === index && "border-navy",
                )}
              >
                {photo}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-neutral-500">[One short sentence about this design.]</p>
      </div>
    </Window>
  );
}
