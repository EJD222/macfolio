"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Window from "@/components/Window";
import { useNow } from "@/hooks/use-now";
import { cn } from "@/lib/utils";

const notes = [
  { title: "About me", preview: "Hello, my name is El-J...", href: "/about" },
  { title: "Experience", preview: "Software engineer, 2025 to now", href: "/about/experience" },
  { title: "Skills", preview: "Front-end, back-end, AI, design", href: "/about/skills" },
  { title: "Résumé.pdf", preview: "Attachment", href: "/resume" },
];

export default function NotesWindow({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const now = useNow();

  return (
    <Window title="Notes" bodyClassName="flex flex-col overflow-hidden md:flex-row">
      <nav aria-label="Notes" className="flex shrink-0 gap-2 overflow-x-auto bg-panel p-2.5 md:w-70 md:flex-col">
        <p className="px-3.5 pt-2 pb-1 text-[11px] font-semibold text-neutral-500 max-md:hidden">About El-J</p>
        {notes.map((note) => (
          <Link
            key={note.href}
            href={note.href}
            aria-current={pathname === note.href ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-lg px-4 py-2.5",
              pathname === note.href ? "bg-[#ffe08a]" : "hover:bg-black/5",
            )}
          >
            <span className="block text-sm font-semibold">{note.title}</span>
            <span className="mt-0.5 block text-xs text-neutral-500 max-md:hidden">{note.preview}</span>
          </Link>
        ))}
      </nav>
      <article className="min-h-0 flex-1 overflow-y-auto px-6 pt-4 pb-10 md:px-12">
        <p className="h-4 text-center text-xs text-neutral-500">
          {now?.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>
        {children}
      </article>
    </Window>
  );
}
