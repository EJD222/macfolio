import { Suspense } from "react";
import AppWindow from "@/components/AppWindow";
import FinderWindow from "@/components/work/FinderWindow";

export default function FinderLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppWindow label="Finder">
      <Suspense>
        <FinderWindow>{children}</FinderWindow>
      </Suspense>
    </AppWindow>
  );
}
