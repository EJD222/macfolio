export type ProjectCategory = "full-stack" | "ai";

export type MediaBlock =
  | { type: "screenshots"; count: number }
  | { type: "video" }
  | { type: "redirect" };

export type Project = {
  slug: string;
  name: string;
  summary: string;
  headline: string;
  categories: ProjectCategory[];
  planned?: boolean;
  stack: string;
  award?: string;
  liveUrl: string | null;
  repoUrl: string | null;
  media: MediaBlock[];
};

// Anything in [square brackets] is a placeholder to fill in.
const unfilled = {
  stack: "[Tech stack]",
  liveUrl: null,
  repoUrl: null,
  media: [{ type: "screenshots", count: 4 }] satisfies MediaBlock[],
};

export const projects: Project[] = [
  {
    ...unfilled,
    slug: "lmk",
    name: "lmk",
    summary: "Helps groups decide together using AI.",
    headline: 'From "let me know" to "let\'s go".',
    categories: ["full-stack", "ai"],
    stack: "React, FastAPI, Supabase, OpenAI",
    award: "Product Bundle, Everyone Ships Now",
    media: [{ type: "screenshots", count: 4 }, { type: "video" }, { type: "redirect" }],
  },
  {
    ...unfilled,
    slug: "pokedex",
    name: "Pokédex",
    summary: "A Pokédex web app built in TypeScript.",
    headline: "A Pokédex web app.",
    categories: ["full-stack"],
    stack: "TypeScript",
  },
  {
    ...unfilled,
    slug: "baybayin-detection",
    name: "Baybayin Detection",
    summary: "Detects Baybayin script with YOLOv8.",
    headline: "Reading Baybayin script.",
    categories: ["full-stack", "ai"],
    stack: "YOLOv8",
  },
  {
    ...unfilled,
    slug: "vision",
    name: "VISION",
    summary: "Object detection app built with Streamlit.",
    headline: "Object detection in the browser.",
    categories: ["full-stack", "ai"],
    stack: "Streamlit",
  },
  {
    ...unfilled,
    slug: "automation-build",
    name: "Automation build",
    summary: "An automation build that is in the pipeline.",
    headline: "Automation build.",
    categories: ["full-stack", "ai"],
    planned: true,
  },
  {
    ...unfilled,
    slug: "rag-docs-assistant",
    name: "RAG docs assistant",
    summary: "A document assistant that is in the pipeline.",
    headline: "RAG docs assistant.",
    categories: ["full-stack", "ai"],
    planned: true,
  },
];
