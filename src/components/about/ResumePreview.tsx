"use client";

import { useRef, useState } from "react";
import { toast } from "@/components/Toast";
import { Button, buttonVariants } from "@/components/ui/button";
import Window from "@/components/Window";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Placeholder pages until the real résumé is added.
const pages = [
  ["Experience", "Projects", "Education", "Skills"],
  ["Certifications", "Awards", "Interests"],
];

const downloadStyle = "h-7 cursor-pointer rounded-full bg-navy px-5.5 text-xs font-semibold text-white hover:bg-navy/80";

export function ResumePreview() {
  const [current, setCurrent] = useState(0);
  const sheets = useRef<(HTMLElement | null)[]>([]);

  function show(index: number) {
    setCurrent(index);
    sheets.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  const download = site.resumeUrl ? (
    <a href={site.resumeUrl} download className={cn(buttonVariants({ className: downloadStyle }))}>
      Download PDF
    </a>
  ) : (
    <Button className={downloadStyle} onClick={() => toast("Placeholder: add public/resume.pdf first.")}>
      Download PDF
    </Button>
  );

  return (
    <Window title="Resume.pdf" action={download} bodyClassName="flex overflow-hidden">
      <nav aria-label="Pages" className="w-50 shrink-0 overflow-y-auto bg-panel py-4 max-md:hidden">
        {pages.map((_, index) => (
          <button key={index} type="button" onClick={() => show(index)} className="mx-auto mb-3 block cursor-pointer">
            <span className={cn("block rounded-lg border-[7px] border-transparent", current === index && "border-[#c9d4ea]")}>
              <span className="flex h-33.5 w-24 flex-col gap-2 rounded-[3px] bg-white px-2.5 pt-3.5">
                {[1, 1, 0, 1, 1, 0, 1, 1].map((full, line) => (
                  <span key={line} className={cn("h-1 rounded-full bg-[#d6d6dc]", full ? "w-full" : "w-2/3")} />
                ))}
              </span>
            </span>
            <span className="mt-1 block text-center text-[11px] text-neutral-500">{index + 1}</span>
          </button>
        ))}
      </nav>

      <div className="flex-1 space-y-4 overflow-y-auto bg-[#dedee2] p-3 md:py-6">
        {pages.map((sections, index) => (
          <section
            key={index}
            ref={(node) => {
              sheets.current[index] = node;
            }}
            className="mx-auto min-h-170 max-w-130 rounded-[3px] bg-white p-6 md:p-11"
          >
            {index === 0 && (
              <header className="mb-8">
                <h1 className="font-display text-[28px] leading-10 font-semibold">El-J Diaz</h1>
                <p className="text-[13px] text-neutral-500">Full-stack Engineer&ensp;·&ensp;Philippines</p>
              </header>
            )}
            {sections.map((heading) => (
              <div key={heading} className="mb-10">
                <h2 className="mb-4 text-sm font-semibold">{heading}</h2>
                <div className="space-y-[9px]" aria-label="Placeholder text">
                  <div className="h-[7px] rounded-full bg-tile" />
                  <div className="h-[7px] rounded-full bg-tile" />
                  <div className="h-[7px] w-5/8 rounded-full bg-tile" />
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </Window>
  );
}
