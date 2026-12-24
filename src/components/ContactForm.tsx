"use client";

import { ArrowUpRight } from "lucide-react";
import { useActionState, useState } from "react";
import { sendMessage } from "@/app/contact/actions";
import { Button, buttonVariants } from "@/components/ui/button";
import Window from "@/components/Window";
import { defaultMail, mailtoHref, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const row = "flex h-[46px] shrink-0 items-center border-b text-sm";
const label = "w-18 shrink-0 text-neutral-500";
const input = "h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-neutral-400";

const profiles = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "GitHub", href: site.links.github },
  { label: "Behance", href: site.links.behance },
];

export function ContactForm() {
  const [result, action, pending] = useActionState(sendMessage, null);
  // Controlled, so React keeps the text after the form is submitted.
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState(defaultMail.subject);
  const [body, setBody] = useState(defaultMail.body);

  return (
    <Window title="New Message">
      <form action={action} className="flex min-h-full flex-col px-7 pt-[5px] pb-6">
        <div className={row}>
          <span className={label}>To:</span>
          <a href={mailtoHref(subject, body)} className="truncate text-link underline">
            {site.email}
          </a>
        </div>
        <label className={row}>
          <span className={label}>From:</span>
          <input
            name="from"
            type="email"
            autoComplete="email"
            placeholder="your email"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className={input}
          />
        </label>
        <label className={row}>
          <span className={label}>Subject:</span>
          <input name="subject" value={subject} onChange={(event) => setSubject(event.target.value)} className={input} />
        </label>
        <textarea
          name="body"
          aria-label="Message"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          className="min-h-32 flex-1 resize-none py-6 text-[15px] leading-[18px] outline-none"
        />
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

        <p aria-live="polite" className={cn("min-h-5 text-xs", result?.ok ? "text-green-700" : "text-red-600")}>
          {result?.message}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-5.5 gap-y-3">
          <a
            href={mailtoHref(subject, body)}
            className={cn(buttonVariants({ className: "h-9 w-50 rounded-full bg-navy text-[13px] font-semibold text-white hover:bg-navy/80" }))}
          >
            Open in mail app <ArrowUpRight className="size-3.5" />
          </a>
          <Button type="submit" variant="secondary" disabled={pending} className="h-9 cursor-pointer rounded-full bg-tile px-5 text-[13px] font-semibold">
            {pending ? "Sending…" : "Send"}
          </Button>
          {profiles.map((profile) =>
            profile.href ? (
              <a key={profile.label} href={profile.href} target="_blank" rel="noreferrer" className="text-[13px] text-link underline">
                {profile.label}
              </a>
            ) : (
              <span key={profile.label} title={`Placeholder: add your ${profile.label} link`} className="text-[13px] text-link underline">
                {profile.label}
              </span>
            ),
          )}
        </div>
      </form>
    </Window>
  );
}
