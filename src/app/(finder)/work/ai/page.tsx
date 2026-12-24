import type { Metadata } from "next";
import { ProjectGrid } from "@/components/work/ProjectGrid";

export const metadata: Metadata = { title: "AI & Automation" };

export default function AiWorkPage() {
  return <ProjectGrid category="ai" />;
}
