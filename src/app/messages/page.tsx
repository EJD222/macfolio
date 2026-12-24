import type { Metadata } from "next";
import AppWindow from "@/components/AppWindow";
import { Messages } from "@/components/Messages";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <AppWindow label="Messages">
      <Messages />
    </AppWindow>
  );
}
