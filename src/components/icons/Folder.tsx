import { cn } from "@/lib/utils";

/** The glossy folder used for the intro lettering. */
export function GlossFolder({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 61 53" className={cn("block", className)} aria-hidden>
      <path d="M0.5 6Q0.5 0.5 6 0.5H24Q28 0.5 30.5 4L33 7H56Q60.5 7 60.5 12V40H0.5Z" fill="#5b94de" />
      <rect x="0.5" y="11.5" width="60" height="41" rx="4" fill="#8cbef4" stroke="#5b8fdc" />
      <rect x="2" y="13.5" width="57" height="2" rx="1" fill="#dcecfd" />
    </svg>
  );
}

/** The flat folder used on the desktop. */
export function DesktopFolder({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 57" className={cn("block", className)} aria-hidden>
      <rect width="30" height="16" rx="4" fill="#4aa8f0" />
      <rect y="7" width="72" height="50" rx="8" fill="#9dcbf7" />
    </svg>
  );
}
