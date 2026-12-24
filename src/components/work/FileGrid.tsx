import Link from "next/link";

type Item = {
  key: string;
  href?: string;
  name: string;
  summary: string;
  preview: string;
};

export function FileGrid({ items }: { items: Item[] }) {
  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <ul className="grid gap-x-6 gap-y-5 p-5 sm:grid-cols-2 md:p-8 md:pt-[27px] lg:grid-cols-3">
          {items.map((item) => {
            const content = (
              <>
                <span className="flex aspect-269/200 items-center justify-center rounded-[10px] bg-tile text-xs text-neutral-500 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:brightness-95 motion-reduce:transform-none">
                  {item.preview}
                </span>
                <span className="mt-3.5 block text-base font-semibold">{item.name}</span>
                <span className="mt-0.5 block text-xs text-neutral-500">{item.summary}</span>
              </>
            );

            return (
              <li key={item.key}>
                {item.href ? (
                  <Link href={item.href} className="group block">
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <p className="shrink-0 px-8 pt-2 pb-5 text-xs text-neutral-500">
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>
    </>
  );
}
