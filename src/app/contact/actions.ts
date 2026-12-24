"use server";

import { site } from "@/lib/site";

export type SendResult = { ok: boolean; message: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string, max: number) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Sends the contact form through Resend. Without RESEND_API_KEY it sends
 * nothing and says so; see .env.example.
 */
export async function sendMessage(_previous: SendResult | null, formData: FormData): Promise<SendResult> {
  // Hidden field that only bots fill in.
  if (field(formData, "company", 200)) return { ok: true, message: "Message sent." };

  const from = field(formData, "from", 200);
  const subject = field(formData, "subject", 200);
  const body = field(formData, "body", 5000);

  if (!emailPattern.test(from)) return { ok: false, message: "Add your email so I can reply." };
  if (!subject || !body) return { ok: false, message: "Add a subject and a message." };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, message: "Not sent: sending isn't set up yet. Use “Open in mail app”." };
  }

  const failed = { ok: false, message: "Not sent. Please use “Open in mail app”." };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: site.email,
        reply_to: from,
        subject,
        text: body,
      }),
    });
    return response.ok ? { ok: true, message: "Message sent." } : failed;
  } catch {
    return failed;
  }
}
