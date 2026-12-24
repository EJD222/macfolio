"use client";

import { CloudSun, Pause, Play, SkipBack, SkipForward, UserRound } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { useNow } from "@/hooks/use-now";
import { cn } from "@/lib/utils";

const nowList = ["Software engineering", "Learning AI automation", "Freelance projects & design"];

function Widget({ className, ...props }: React.ComponentProps<typeof Card>) {
  return <Card className={cn("gap-0 rounded-[14px] bg-white py-0 text-ink ring-0 transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none", className)} {...props} />;
}

export default function Widgets() {
  const now = useNow();

  return (
    <aside
      aria-label="Widgets"
      className="mx-auto grid w-full max-w-60 grid-cols-2 content-start gap-x-3 gap-y-6 lg:absolute lg:top-20 lg:right-12 lg:w-60"
    >
      <Widget className="h-28.5 p-4">
        <p className="text-[11px] font-semibold text-[#ff3b30] uppercase">
          {now?.toLocaleDateString("en-US", { weekday: "long" })}
        </p>
        <p className="mt-2 h-11 font-display text-[40px] leading-11 font-semibold">{now?.getDate()}</p>
        <p className="text-[11px] text-neutral-500">{now?.toLocaleDateString("en-US", { month: "long" })}</p>
      </Widget>

      {/* Placeholder weather: not connected to a weather service. */}
      <Widget className="relative h-28.5 p-4">
        <p className="text-[11px] font-semibold">Philippines</p>
        <CloudSun className="absolute top-3 right-2.5 size-6 text-amber-400" aria-hidden />
        <p className="mt-3.5 font-display text-[26px] font-semibold">30ºC</p>
        <p className="text-[11px] text-neutral-500">Partly sunny</p>
      </Widget>

      <Widget className="col-span-2 bg-[#ffe27a] p-4.5 pb-5">
        <h2 className="text-[15px] font-semibold">Now</h2>
        <ul className="mt-3 list-disc space-y-2.5 pl-4 text-[13px]">
          {nowList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Widget>

      <Widget className="h-28.5">
        <MapArt />
        <div className="px-4 pt-2">
          <p className="text-[13px] font-semibold">Philippines</p>
          <p className="text-[11px] text-neutral-500">GMT+8</p>
        </div>
      </Widget>

      <Widget className="h-28.5 items-center justify-end bg-[#dce5f8] pb-3">
        <UserRound className="size-12 fill-[#8fa8d8] text-[#8fa8d8]" aria-hidden />
        <p className="mt-2 text-xs font-semibold text-[#4a5a80]">Your photo</p>
      </Widget>

      <MusicWidget />
    </aside>
  );
}

function MapArt() {
  return (
    <svg viewBox="0 0 114 68" className="h-17 w-full shrink-0" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="114" height="68" fill="#e8efe6" />
      <rect width="32" height="30" fill="#d3e8c8" />
      <path d="M82 0H114V68H96Q100 40 86 28Q76 16 82 0Z" fill="#bfdcf7" />
      <path d="M0 18L114 74M22 0L48 68" stroke="#fff" strokeWidth="5" />
      <path d="M0 52L100 24" stroke="#ffd76a" strokeWidth="3" />
      <circle cx="52" cy="37" r="12" fill="#0a84ff" opacity="0.2" />
      <circle cx="52" cy="37" r="5" fill="#0a84ff" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

/** Placeholder player: there is no audio behind it yet. */
function MusicWidget() {
  const [playing, setPlaying] = useState(true);

  return (
    <Widget className="col-span-2 bg-[#1f2030] p-4 pb-3 text-white">
      <div className="flex items-center gap-3">
        <span className="flex size-13 items-center justify-center rounded-xl bg-[#6f8fd8]">
          <span className="flex size-8 items-center justify-center rounded-full bg-navy">
            <span className="size-2.5 rounded-full bg-[#b4c7ec]" />
          </span>
        </span>
        <div>
          <p className="text-[13px] font-semibold">Your favourite song</p>
          <p className="text-[11px] text-white/60">Artist name</p>
        </div>
      </div>
      <div className="relative mt-4.5 h-1 rounded-full bg-white/20">
        <div className="h-full w-[41%] rounded-full bg-[#1ed760]" />
        <span className="absolute top-1/2 left-[41%] size-2.5 -translate-1/2 rounded-full bg-white" />
      </div>
      <div className="mt-3 flex items-center justify-center gap-5">
        <SkipBack className="size-4 fill-white" aria-hidden />
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? "Pause" : "Play"}
          className="flex size-6 cursor-pointer items-center justify-center rounded-full bg-white text-[#1f2030] transition-transform hover:scale-115"
        >
          {playing ? <Pause className="size-3 fill-current" /> : <Play className="size-3 fill-current" />}
        </button>
        <SkipForward className="size-4 fill-white" aria-hidden />
      </div>
    </Widget>
  );
}
