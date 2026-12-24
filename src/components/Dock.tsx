"use client";

import { Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const tile = "flex size-12 shrink-0 items-center justify-center rounded-[11px]";

const apps = [
  {
    label: "Mail",
    href: "/contact",
    icon: (
      <span className={cn(tile, "bg-linear-to-b from-[#1a62f5] to-[#1fd0fb] text-white")}>
        <Mail className="size-8" />
      </span>
    ),
  },
  {
    label: "Messages",
    href: "/messages",
    icon: (
      <span className={cn(tile, "bg-linear-to-b from-[#5ff777] to-[#0abc28] text-white")}>
        <MessageCircle className="size-8 fill-current" />
      </span>
    ),
  },
  {
    label: "Notes",
    href: "/about",
    icon: (
      <span className={cn(tile, "flex-col justify-start overflow-hidden bg-white")}>
        <span className="h-3.5 w-full bg-[#ffcc00]" />
        {[0, 1, 2].map((line) => (
          <span key={line} className="mt-2 h-px w-full bg-neutral-300" />
        ))}
      </span>
    ),
  },
];

// Tools used day to day. Only GitHub links anywhere.
const tools = [
  {
    label: "VS Code",
    icon: (
      <span className={cn(tile, "bg-white")}>
        <svg viewBox="0 0 24 24" className="size-8" aria-hidden>
          <path d="M17 2l4.5 2v16L17 22 7.5 13.5 4 16.5 2 15.5v-7l2-1 3.5 3zm0 5.5L11.5 12l5.5 4.5z" fill="#007acc" />
        </svg>
      </span>
    ),
  },
  {
    label: "Claude",
    icon: (
      <span className={cn(tile, "bg-[#d97757] text-white")}>
        <BrandIcon name="claude" className="size-8" />
      </span>
    ),
  },
  { label: "Photoshop", icon: <span className={cn(tile, "bg-[#001e36] text-[22px] font-bold text-[#31a8ff]")}>Ps</span> },
  { label: "Illustrator", icon: <span className={cn(tile, "bg-[#330000] text-[22px] font-bold text-[#ff9a00]")}>Ai</span> },
  {
    label: "ChatGPT",
    icon: (
      <span className={cn(tile, "bg-white text-black")}>
        <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <path key={angle} d="M12 3.5a4 4 0 0 1 4 4v5" transform={`rotate(${angle} 12 12)`} />
          ))}
        </svg>
      </span>
    ),
  },
  {
    label: "Notion",
    icon: (
      <span className={cn(tile, "bg-white text-black")}>
        <BrandIcon name="notion" className="size-8" />
      </span>
    ),
  },
  {
    label: "GitHub",
    href: site.links.github,
    icon: (
      <span className={cn(tile, "bg-white text-black")}>
        <BrandIcon name="github" className="size-9" />
      </span>
    ),
  },
];

const lift = "block transition-transform hover:-translate-y-1.5";

export default function Dock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Dock"
      className="fixed bottom-3.5 left-1/2 z-20 flex max-w-[calc(100vw-16px)] -translate-x-1/2 items-center gap-2.5 overflow-x-auto rounded-[20px] border border-white/50 bg-white/70 p-2.5 backdrop-blur-md"
    >
      {apps.map((app) => (
        <Link key={app.label} href={app.href} title={app.label} aria-label={app.label} className={cn("relative", lift)}>
          {app.icon}
          {pathname.startsWith(app.href) && (
            <span className="absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-ink" />
          )}
        </Link>
      ))}
      <span className="h-10 w-px shrink-0 bg-black/15" />
      {tools.map((tool) =>
        tool.href ? (
          <a key={tool.label} href={tool.href} target="_blank" rel="noreferrer" title={tool.label} aria-label={tool.label} className={lift}>
            {tool.icon}
          </a>
        ) : (
          <span key={tool.label} title={tool.label} role="img" aria-label={tool.label} className={lift}>
            {tool.icon}
          </span>
        ),
      )}
    </nav>
  );
}
