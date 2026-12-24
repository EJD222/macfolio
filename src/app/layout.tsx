import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Suspense } from "react";
import { BootGate } from "@/components/boot/BootGate";
import DesktopIcons from "@/components/DesktopIcons";
import Dock from "@/components/Dock";
import MenuBar from "@/components/MenuBar";
import { Toaster } from "@/components/Toast";
import WelcomeWindow from "@/components/WelcomeWindow";
import Widgets from "@/components/Widgets";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "ejd", template: "%s · ejd" },
  description: "EL-J Diaz, full-stack engineer with a designer's eye.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">
        <noscript>
          <style>{`[data-boot-cover]{display:none}`}</style>
        </noscript>
        <BootGate>
          {/* The desktop is shared by every route; each route adds its window. */}
          <div className="min-h-dvh bg-linear-to-b from-sky-top to-sky-bottom lg:h-dvh lg:min-h-160 lg:overflow-hidden">
            <MenuBar />
            <main className="flex flex-col gap-8 px-4 pt-6 pb-28 lg:static lg:block lg:p-0">
              <DesktopIcons />
              <WelcomeWindow />
              <Widgets />
              {children}
            </main>
            <Suspense>
              <Dock />
            </Suspense>
          </div>
        </BootGate>
        <Toaster />
      </body>
    </html>
  );
}
