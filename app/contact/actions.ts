"use server";

import { z } from "zod";

export type ContactState = { status: "idle" | "ok" | "error"; message?: string; fields?: Record<string, string> };

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  email: z.string().trim().email("That email doesn't look right"),
  topic: z.enum(["agency", "collab", "hello"]),
  message: z.string().trim().min(10, "A little more detail helps").max(5000),
});

const topics = { agency: "Nexus Media enquiry", collab: "Collaboration", hello: "Just saying hi" } as const;

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real people never fill this in.
  if (form.get("company")) return { status: "ok" };

  const raw = Object.fromEntries(["name", "email", "topic", "message"].map((k) => [k, String(form.get(k) ?? "")]));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check the form", fields: raw };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL; // kept in env so the address never ships in the page
  const from = process.env.CONTACT_FROM_EMAIL ?? "Notebook <onboarding@resend.dev>";
  if (!key || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return { status: "error", message: "The form isn't connected yet. Please try again soon.", fields: raw };
  }

  const { name, email, topic, message } = parsed.data;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `${topics[topic]} from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>\nTopic: ${topics[topic]}`,
    }),
  });
  if (!res.ok) {
    console.error("Contact form: Resend returned", res.status, await res.text());
    return { status: "error", message: "Something went wrong sending that. Please try again.", fields: raw };
  }
  return { status: "ok" };
}
