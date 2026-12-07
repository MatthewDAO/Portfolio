"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "./actions";

const base = "w-full border-[1.5px] border-ink bg-card px-5 py-3 text-base text-ink placeholder:text-muted";
const field = `${base} rounded-full`;

export function ContactForm({ defaultTopic = "hello" }: { defaultTopic?: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });

  if (state.status === "ok") {
    return (
      <div role="status" className="card card-shadow flex items-center gap-4 p-8">
        <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-hl text-hl-ink">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" className="[stroke-dasharray:24] [stroke-dashoffset:24] animate-[draw_.5s_.1s_ease-out_forwards]" />
          </svg>
        </span>
        <p className="m-0 text-lg font-semibold">Thanks, your message is on its way. I&apos;ll reply by email.</p>
      </div>
    );
  }

  const v = state.fields ?? {};
  return (
    <form action={action} className="flex flex-col gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-sm font-semibold">Name</span>
          <input name="name" required autoComplete="name" defaultValue={v.name} className={field} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-sm font-semibold">Email</span>
          <input name="email" type="email" required autoComplete="email" defaultValue={v.email} className={field} />
        </label>
      </div>
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 font-mono text-sm font-semibold">What&apos;s it about?</legend>
        <div className="flex flex-wrap gap-2">
          {[
            ["agency", "Hiring Nexus Media"],
            ["collab", "Collaborating"],
            ["hello", "Just saying hi"],
          ].map(([value, label]) => (
            <label key={value} className="cursor-pointer">
              <input type="radio" name="topic" value={value} defaultChecked={(v.topic ?? defaultTopic) === value} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-ink px-5 text-sm peer-checked:bg-ink peer-checked:text-inv peer-focus-visible:outline-2 peer-focus-visible:outline-link">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2">
        <span className="font-mono text-sm font-semibold">Message</span>
        <textarea name="message" required rows={6} defaultValue={v.message} className={`${base} rounded-2xl`} />
      </label>
      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.status === "error" && (
        <p role="alert" className="m-0 font-mono text-sm text-failure">{state.message}</p>
      )}
      <div>
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-link px-7 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60 dark:text-[#121315]"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
