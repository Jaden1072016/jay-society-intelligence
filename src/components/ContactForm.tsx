"use client";

import { useState } from "react";

const topics = [
  "Early access",
  "Data deletion or privacy request",
  "Account disconnection help",
  "Developer or API question",
  "General question",
];

const field =
  "mt-2 block w-full rounded-lg border border-line-strong bg-panel px-3.5 py-2.5 text-ink placeholder:text-muted focus:border-live focus:outline-none";

export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const from = String(data.get("email") || "").trim();
    const topic = String(data.get("topic") || "");
    const message = String(data.get("message") || "").trim();

    if (!name || !from || !message) {
      setError("Fill in your name, email and message to continue.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
      setError("Enter a valid email address, like name@example.com.");
      return;
    }
    setError("");

    const subject = `[Jay Society Intelligence] ${topic}`;
    const body = `Name: ${name}\nReply to: ${from}\nTopic: ${topic}\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-soft">
          Name
          <input name="name" autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block text-sm font-medium text-soft">
          Email
          <input name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
        </label>
      </div>
      <label className="block text-sm font-medium text-soft">
        Topic
        <select name="topic" className={field} defaultValue="Early access">
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-soft">
        Message
        <textarea
          name="message"
          rows={5}
          className={field}
          placeholder="Tell us about your channel, or what you need help with"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-plan">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="rounded-lg bg-ink px-5 py-3 text-sm font-medium text-night transition-colors hover:bg-white"
        >
          Open email to send
        </button>
        <p className="text-xs leading-relaxed text-muted">
          This opens your email app with the message filled in. Nothing is stored on this website.
        </p>
      </div>

      {opened && (
        <p role="status" className="rounded-lg border border-live/30 bg-live-deep/25 p-3 text-sm text-soft">
          Your email app should now be open with the message ready. If nothing happened, email us directly at{" "}
          <a href={`mailto:${email}`} className="text-live underline underline-offset-4">
            {email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
