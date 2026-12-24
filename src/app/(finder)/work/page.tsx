import type { Metadata } from "next";
import { ProjectGrid } from "@/components/work/ProjectGrid";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return <ProjectGrid category="full-stack" />;
}
