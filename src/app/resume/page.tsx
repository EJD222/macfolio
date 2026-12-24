import type { Metadata } from "next";
import { ResumePreview } from "@/components/about/ResumePreview";
import AppWindow from "@/components/AppWindow";

export const metadata: Metadata = { title: "Resume.pdf" };

export default function ResumePage() {
  return (
    <AppWindow label="Resume.pdf">
      <ResumePreview />
    </AppWindow>
  );
}
