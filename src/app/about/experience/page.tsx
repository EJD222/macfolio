import type { Metadata } from "next";

export const metadata: Metadata = { title: "Experience" };

// Anything in [square brackets] is a placeholder to fill in.
const entries = [
  {
    role: "Software Engineer",
    where: "[Company name]  ·  2025 to now",
    detail: "[What you build at work, the stack you use, and one result you are proud of.]",
  },
  {
    role: "Hackathon winner, lmk",
    where: "Everyone Ships Now  ·  2026",
    detail: "Built lmk, an app that helps groups decide together using AI. Won Product Bundle.",
  },
  {
    role: "Freelance Designer",
    where: "UI/UX, graphics, logos",
    detail: "Design logos, graphics and interfaces for freelance clients.",
  },
  {
    role: "[Internship or earlier role]",
    where: "[Organisation]",
    detail: "[What you did there and what you learned.]",
  },
  {
    role: "BS Information Technology",
    where: "Angeles University Foundation",
    detail: "[Focus area, capstone project or honours.]",
  },
];

export default function ExperiencePage() {
  return (
    <>
      <h1 className="mt-9 font-display text-[28px] font-semibold">Experience</h1>
      <ul className="mt-6 space-y-[30px]">
        {entries.map((entry) => (
          <li key={entry.role}>
            <h2 className="text-[17px] font-semibold">{entry.role}</h2>
            <p className="text-sm whitespace-pre-wrap text-neutral-500">{entry.where}</p>
            <p className="mt-0.5 text-sm">{entry.detail}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
