import { cn } from "@/lib/utils";
import { ArrowUpRight, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PlaceholderButton } from "@/components/work/PlaceholderButton";

export const casePage = "px-5 py-8 md:px-16 md:py-10";

type Action = { label: string; href: string | null };

type Props = {
  headline: string;
  summary: string;
  meta: { label: string; value: string }[];
  actions: Action[];
  award?: string;
  children: React.ReactNode;
};

const pill = "h-9 min-w-30 cursor-pointer gap-1 rounded-full px-7 text-[13px] font-semibold";

export function ActionLink({ action, primary }: { action: Action; primary?: boolean }) {
  const className = `${pill} ${primary ? "bg-navy text-white hover:bg-navy/80" : "bg-tile hover:bg-tile/70"}`;
  const content = (
    <>
      {action.label} <ArrowUpRight className="size-3.5" />
    </>
  );

  return action.href ? (
    <a href={action.href} target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "secondary", className }))}>
      {content}
    </a>
  ) : (
    <PlaceholderButton className={className} message={`Placeholder: the ${action.label.toLowerCase()} link isn't added yet.`}>
      {content}
    </PlaceholderButton>
  );
}

export function CaseStudy({ headline, summary, meta, actions, award, children }: Props) {
  return (
    <article className={casePage}>
      <p className="inline-block rounded-md bg-panel px-3 py-1 text-xs font-semibold">Overview</p>
      <h1 className="mt-4 font-display text-2xl font-semibold md:text-[30px] md:leading-10">{headline}</h1>
      <p className="mt-2 text-[15px] text-neutral-500">{summary}</p>

      <dl className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-0">
        {meta.map((item) => (
          <div key={item.label}>
            <dt className="text-[11px] font-semibold text-neutral-500 uppercase">{item.label}</dt>
            <dd className="mt-1 text-sm">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {actions.map((action, index) => (
          <ActionLink key={action.label} action={action} primary={index === 0} />
        ))}
        {award && (
          <p className="flex items-center gap-2 pl-3 text-[13px] font-semibold text-navy">
            <Star className="size-3 fill-current" />
            {award}
          </p>
        )}
      </div>

      <div className="mt-8.5 space-y-6">{children}</div>
    </article>
  );
}

