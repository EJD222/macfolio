"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatTime, useNow } from "@/hooks/use-now";
import { site } from "@/lib/site";
import { useDesktop } from "@/store/desktop";

const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function MenuBar() {
  const setStage = useDesktop((s) => s.setStage);

  return (
    <header className="sticky top-0 z-20 flex h-8 items-center gap-1 bg-white/80 px-2 text-[13px] text-ink backdrop-blur-md">
      <DropdownMenu>
        <DropdownMenuTrigger className="cursor-pointer rounded px-3 text-sm font-bold">ejd</DropdownMenuTrigger>
        <DropdownMenuContent className="w-40">
          <DropdownMenuItem onClick={() => setStage("lock")}>Lock screen</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setStage("intro")}>Replay intro</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <nav className="flex">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(buttonVariants({ variant: "ghost", size: "sm", className: "h-6 px-2.5 text-[13px] font-normal md:px-4.5" }))}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <p className="ml-auto flex items-center gap-2 max-md:hidden">
        <span className="size-2 rounded-full bg-[#28c840]" />
        {site.status}
      </p>
      <Clock />
    </header>
  );
}

function Clock() {
  const now = useNow();

  return (
    <p className="shrink-0 text-right whitespace-nowrap max-md:ml-auto md:mr-6 md:ml-8 md:w-26">
      {now && `${now.toLocaleDateString("en-US", { weekday: "short" })} ${formatTime(now)}`}
    </p>
  );
}
