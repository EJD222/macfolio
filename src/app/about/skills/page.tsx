import type { Metadata } from "next";
import { Contributions } from "@/components/about/Contributions";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Skills" };

const skills = [
  ["Front-end", "TypeScript, React, Tailwind"],
  ["Back-end & mobile", "NestJS, FastAPI, Postgres, Flutter, .NET MAUI"],
  ["AI", "ChatGPT, Claude, YOLO"],
  ["Design", "Figma, Photoshop, Illustrator"],
  ["Tools", "VS Code, GitHub, Notion"],
];

export default function SkillsPage() {
  return (
    <>
      <h1 className="mt-9 font-display text-[28px] font-semibold">Skills</h1>
      <dl className="mt-6 space-y-4 text-[15px]">
        {skills.map(([group, list]) => (
          <div key={group} className="flex flex-col gap-1 sm:flex-row">
            <dt className="w-43 shrink-0 font-semibold">{group}</dt>
            <dd className="text-neutral-500">{list}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-13 mb-4 font-display text-xl font-semibold">Contributions</h2>
      <Contributions />
      <div className="mt-4 flex max-w-168 justify-between gap-4 text-xs">
        <p className="text-neutral-500">Sample data. Your GitHub activity goes here.</p>
        {site.links.github ? (
          <a href={site.links.github} target="_blank" rel="noreferrer" className="font-semibold text-link underline">
            View on GitHub ↗
          </a>
        ) : (
          <span className="font-semibold text-link underline" title="Placeholder: add your GitHub link">
            View on GitHub ↗
          </span>
        )}
      </div>
    </>
  );
}
