import type { Metadata } from "next";
import AppWindow from "@/components/AppWindow";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <AppWindow label="New Message" size="small">
      <ContactForm />
    </AppWindow>
  );
}
