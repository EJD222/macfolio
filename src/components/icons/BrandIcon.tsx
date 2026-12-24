import { siBehance, siClaude, siGithub, siGmail, siNotion } from "simple-icons";
import { cn } from "@/lib/utils";

const icons = {
  behance: siBehance,
  claude: siClaude,
  github: siGithub,
  gmail: siGmail,
  notion: siNotion,
};

export function BrandIcon({ name, className }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("size-6", className)} aria-hidden>
      <path d={icons[name].path} />
    </svg>
  );
}
