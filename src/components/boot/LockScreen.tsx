"use client";

import { ArrowRight } from "lucide-react";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { useNow } from "@/hooks/use-now";
import { mailtoHref, site } from "@/lib/site";

const roles = [
  { mark: "{ }", title: ["Full-stack", "Engineer"] },
  { mark: "AI", title: ["AI &", "Automation"] },
  { mark: "✦", title: ["UI/UX &", "Graphic Designer"] },
];

const socials = [
  {
    label: "LinkedIn",
    href: site.links.linkedin,
    icon: <span className="flex size-8 items-center justify-center rounded-[3px] bg-[#0a66c2] text-xl font-bold text-white">in</span>,
  },
  { label: "GitHub", href: site.links.github, icon: <BrandIcon name="github" className="size-8 text-black" /> },
  {
    label: "Behance",
    href: site.links.behance,
    icon: (
      <span className="flex size-8 items-center justify-center rounded-full bg-[#2b50ff]">
        <BrandIcon name="behance" className="size-5 text-white" />
      </span>
    ),
  },
  { label: "Email", href: mailtoHref(), icon: <BrandIcon name="gmail" className="size-8 text-[#ea4335]" /> },
];

const glass = "border border-white/30 bg-white/15 backdrop-blur-md";

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const now = useNow();

  return (
    <section className="relative flex min-h-dvh flex-col items-center bg-linear-to-b from-sky-top to-sky-bottom px-6 text-white">
      <StatusIcons />

      <p className="mt-20 h-8 font-display text-2xl font-semibold lg:mt-[min(9vh,82px)]">
        {now?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
      </p>
      <p className="h-[1em] font-display text-[clamp(6rem,17vh,9.5rem)] leading-none font-bold">
        {now?.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/, "")}
      </p>

      <ul className="mt-9 grid w-full max-w-153 gap-3 sm:grid-cols-3">
        {roles.map((role) => (
          <li key={role.mark} className={`flex flex-col justify-between gap-5 rounded-2xl p-5 sm:h-32 transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none hover:bg-white/25 ${glass}`}>
            <span className="text-lg font-bold">{role.mark}</span>
            <span className="text-lg leading-[22px] font-semibold">
              {role.title[0]}
              <br />
              {role.title[1]}
            </span>
          </li>
        ))}
      </ul>

      <ul className="mt-3 grid w-full max-w-153 grid-cols-2 gap-3 sm:grid-cols-4">
        {socials.map((social) => {
          const content = (
            <>
              {social.icon}
              {social.label}
            </>
          );
          const style = `flex h-13 items-center gap-3.5 rounded-2xl px-5 text-[13px] font-semibold ${glass}`;

          return (
            <li key={social.label}>
              {social.href ? (
                <a href={social.href} target="_blank" rel="noreferrer" className={`${style} transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none hover:bg-white/25`}>
                  {content}
                </a>
              ) : (
                <span className={style} title={`Placeholder: add your ${social.label} link`}>
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-col items-center pt-10 pb-[min(10vh,94px)]">
        <span className="flex size-16 items-center justify-center rounded-full bg-white text-lg font-bold text-navy">
          ejd
        </span>
        <p className="mt-4 text-lg font-semibold">El-J Diaz</p>
        <button
          type="button"
          autoFocus
          onClick={onUnlock}
          className={`mt-3 flex h-[34px] w-55 cursor-pointer items-center justify-between rounded-full pr-2 pl-4 text-[13px] hover:bg-white/30 ${glass}`}
        >
          Click to unlock
          <span className="flex size-[22px] items-center justify-center rounded-full bg-white/30">
            <ArrowRight className="size-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
}

function StatusIcons() {
  return (
    <div className="absolute top-4 right-8 flex items-center gap-4" aria-hidden>
      <span className="flex items-end gap-[3px]">
        <span className="h-1.5 w-1 rounded-[1px] bg-white" />
        <span className="h-2.5 w-1 rounded-[1px] bg-white" />
        <span className="h-3.5 w-1 rounded-[1px] bg-white" />
      </span>
      <span className="flex items-center gap-px">
        <span className="h-3.5 w-7 rounded-[4px] bg-white" />
        <span className="h-1.5 w-[3px] rounded-r-sm bg-white" />
      </span>
    </div>
  );
}
