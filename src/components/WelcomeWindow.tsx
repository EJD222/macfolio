"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Draggable } from "@/components/Draggable";
import { toast } from "@/components/Toast";
import { Button, buttonVariants } from "@/components/ui/button";
import Window from "@/components/Window";
import { site } from "@/lib/site";
import { useDesktop } from "@/store/desktop";

const pill = "h-9 cursor-pointer rounded-full text-[13px] font-semibold";

export default function WelcomeWindow() {
  const open = useDesktop((s) => s.welcomeOpen);
  const closeWelcome = useDesktop((s) => s.closeWelcome);

  return (
    <AnimatePresence initial={false}>
      {open && (
        <Draggable className="mx-auto w-full max-w-215 lg:absolute lg:top-20 lg:z-10 lg:right-[373px] lg:left-[206px] lg:h-[min(698px,calc(100dvh-182px))] lg:w-auto xl:max-w-215">
          <motion.div
            className="size-full"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2 }}
          >
            <Window title="welcome.txt" onClose={closeWelcome} bodyClassName="@container flex flex-col">
              <div className="my-auto px-6 py-8 @xl:px-14">
                <p className="font-display text-[clamp(1.25rem,3.3cqw,1.75rem)] text-neutral-500">
                  Hi, I&apos;m <mark className="bg-[#b3d4fc] px-0.5 font-semibold text-ink">EL-J Diaz</mark>. I&apos;m a
                </p>
                <h1 className="mt-4 font-display text-[min(14.9cqw,8rem)] leading-none font-bold">
                  Full-Stack
                  <br />
                  Engineer.
                </h1>
                <p className="mt-4 font-display text-[clamp(1.25rem,3.5cqw,1.875rem)] font-bold text-navy">
                  + AI &amp; automation, with a designer&apos;s eye.
                </p>
                <p className="mt-4 max-w-120 text-[17px] leading-[21px] text-neutral-500">
                  One year in the industry. I build web and mobile products end to end, and I design them too.
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link href="/work" className={cn(buttonVariants({ className: `${pill} w-40 bg-navy hover:bg-navy/80` }))}>
                    Open my work
                  </Link>
                  {site.resumeUrl ? (
                    <a href={site.resumeUrl} download className={cn(buttonVariants({ variant: "secondary", className: `${pill} w-37.5 bg-tile` }))}>
                      Download CV
                    </a>
                  ) : (
                    <Button variant="secondary" className={`${pill} w-37.5 bg-tile`} onClick={() => toast("Placeholder: add public/resume.pdf first.")}>
                      Download CV
                    </Button>
                  )}
                </div>
              </div>
            </Window>
          </motion.div>
        </Draggable>
      )}
    </AnimatePresence>
  );
}
