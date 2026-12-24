"use client";

import { AppWindow as AppWindowIcon, Bot, LayoutGrid, MonitorSmartphone, PencilRuler, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Window from "@/components/Window";
import { cn } from "@/lib/utils";

const sidebar = [
  {
    heading: "Coding",
    links: [
      { label: "Full-stack", href: "/work", icon: AppWindowIcon },
      { label: "AI & Automation", href: "/work/ai", icon: Bot },
    ],
  },
  {
    heading: "Designs",
    links: [
      { label: "All designs", href: "/designs", icon: LayoutGrid },
      { label: "Logos", href: "/designs/logos", icon: Star },
      { label: "Graphic design", href: "/designs/graphic-design", icon: PencilRuler },
      { label: "UI / UX", href: "/designs/ui-ux", icon: MonitorSmartphone },
    ],
  },
];

export default function FinderWindow({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <Window
      title={pathname.startsWith("/designs") ? "Design archive" : "Work"}
      bodyClassName="flex flex-col overflow-hidden md:flex-row"
    >
      <nav aria-label="Folders" className="flex shrink-0 gap-1 overflow-x-auto bg-panel p-2.5 md:w-50 md:flex-col md:gap-0">
        {sidebar.map((group) => (
          <div key={group.heading} className="contents">
            <p className="px-2.5 pt-3 pb-2 text-[11px] font-semibold text-neutral-500 max-md:hidden">{group.heading}</p>
            {group.links.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={cn(
                  "mb-1.5 flex h-[30px] shrink-0 items-center gap-2 rounded-md px-2.5 text-[13px] whitespace-nowrap max-md:mb-0",
                  pathname === href ? "bg-[#dcdce3]" : "hover:bg-black/5",
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </Window>
  );
}
