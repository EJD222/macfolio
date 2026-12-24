import type { Metadata } from "next";
import { DesignGrid } from "@/components/work/DesignGrid";

export const metadata: Metadata = { title: "Design archive" };

export default function DesignsPage() {
  return <DesignGrid />;
}
