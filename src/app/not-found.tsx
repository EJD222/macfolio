import Link from "next/link";
import AppWindow from "@/components/AppWindow";
import Window from "@/components/Window";

export default function NotFound() {
  return (
    <AppWindow label="Not found" size="small">
      <Window title="Not found" bodyClassName="flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="font-display text-2xl font-semibold">That file isn&apos;t here.</p>
        <Link href="/" className="text-link underline">
          Back to the desktop
        </Link>
      </Window>
    </AppWindow>
  );
}
