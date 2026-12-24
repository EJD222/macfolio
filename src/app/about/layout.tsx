import { Suspense } from "react";
import NotesWindow from "@/components/about/NotesWindow";
import AppWindow from "@/components/AppWindow";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppWindow label="Notes">
      <Suspense>
        <NotesWindow>{children}</NotesWindow>
      </Suspense>
    </AppWindow>
  );
}
