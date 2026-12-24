"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import Window from "@/components/Window";
import { formatTime, useNow } from "@/hooks/use-now";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const thread = [
  { mine: false, text: "Hi, thanks for stopping by!" },
  { mine: true, text: "What do you do?" },
  { mine: false, text: "I'm a full-stack engineer. I build web and mobile products, and I'm going deeper into AI and automation." },
  { mine: true, text: "Are you open to work?" },
  { mine: false, text: "Yes, open to full-stack roles and freelance design." },
  { mine: false, text: "Email is the best way to reach me." },
];

export function Messages() {
  const now = useNow();

  return (
    <Window title="Messages" bodyClassName="flex overflow-hidden">
      <aside className="w-70 shrink-0 bg-panel p-2.5 pt-[15px] max-md:hidden">
        <div className="flex h-16 items-center gap-2.5 rounded-md bg-mac-blue px-3 text-white">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-semibold text-mac-blue">
            EJ
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">{site.name}</span>
            <span className="block truncate text-xs">Email is the best way...</span>
          </span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto px-4 py-4 md:px-8">
          <p className="h-4 text-center text-xs text-neutral-500">{now && `Today ${formatTime(now)}`}</p>
          <ul className="mt-4 flex flex-col gap-3.5">
            {thread.map((message, i) => (
              <motion.li
                key={message.text}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.2 }}
                className={cn(
                  "w-fit max-w-[min(400px,85%)] rounded-[18px] px-3.5 py-[9px] text-sm leading-[17px]",
                  message.mine ? "self-end bg-mac-blue text-white" : "bg-tile",
                )}
              >
                {message.text}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="flex shrink-0 justify-center border-t py-4">
          <Link
            href="/contact"
            className={cn(buttonVariants({ className: "h-9 rounded-full bg-mac-blue px-6 text-[13px] font-semibold text-white hover:bg-mac-blue/85" }))}
          >
            Write me an email <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </Window>
  );
}
