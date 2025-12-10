"use client";

import { useState } from "react";

export default function ContactForm({ defaultEmail }: { defaultEmail?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(defaultEmail ?? "");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const to = defaultEmail || "hello@sharmarke-duale.com";
    const subject = encodeURIComponent("Website contact from " + (name || "Visitor"));
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    // Use mailto as a simple fallback to send an email from the user's client
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 w-full max-w-xl uc-fade-up">
      <div className="mb-3 flex flex-col gap-2">
        <label className="text-sm text-zinc-700 dark:text-zinc-300">Name</label>
        <input
          className="uc-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
      </div>

      <div className="mb-3 flex flex-col gap-2">
        <label className="text-sm text-zinc-700 dark:text-zinc-300">Email</label>
        <input
          className="uc-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div className="mb-3 flex flex-col gap-2">
        <label className="text-sm text-zinc-700 dark:text-zinc-300">Message</label>
        <textarea
          className="uc-input"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
        />
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" className="uc-button">
          Send
        </button>
        {status === "sent" && <span className="text-sm text-green-600">Opening mail client…</span>}
      </div>
    </form>
  );
}
