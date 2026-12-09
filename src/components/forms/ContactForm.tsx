"use client";

import { useState, type FormEvent } from "react";

const inputCls =
  "w-full rounded-[14px_4px_14px_4px] border-2 border-charcoal/25 bg-cream px-4 py-3 text-base placeholder:text-charcoal-soft/60 focus:border-charcoal";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(data.get("name") ?? "").trim()) next.name = "Please tell us your name.";
    const email = String(data.get("email") ?? "").trim();
    if (!email) next.email = "Please add your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email doesn't look quite right.";
    if (!String(data.get("message") ?? "").trim()) next.message = "Don't forget your message!";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <div className="border-sketch bg-butter-soft p-8 text-center" role="status">
        <p className="text-2xl font-semibold">Thank you!</p>
        <p className="mt-3 leading-relaxed text-charcoal-soft">
          Your message is ready, however, our form isn&rsquo;t connected just
          yet, so nothing has actually been sent. Please reach us on{" "}
          <a href="https://facebook.com/Bee.Manx" className="font-semibold text-honey-deep underline underline-offset-4">
            Facebook
          </a>{" "}
          or WhatsApp in the meantime.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <p className="rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-parchment px-4 py-3 text-sm text-charcoal-soft">
        Heads up: this form isn&rsquo;t connected to our inbox yet, it&rsquo;s
        here to show you what&rsquo;s coming. For now, Facebook or WhatsApp is
        the quickest way to reach us.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-semibold">
            Your name
          </label>
          <input id="name" name="name" type="text" autoComplete="name" className={inputCls} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {errors.name && <p id="name-err" className="mt-1 text-sm font-semibold text-manx">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block font-semibold">
            Email address
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputCls} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {errors.email && <p id="email-err" className="mt-1 text-sm font-semibold text-manx">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="mb-1.5 block font-semibold">
          What&rsquo;s it about?
        </label>
        <select id="topic" name="topic" className={inputCls}>
          <option>General enquiry</option>
          <option>A product or order</option>
          <option>Getting started with beekeeping</option>
          <option>Bee removal</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-semibold">
          Your message
        </label>
        <textarea id="message" name="message" rows={5} className={inputCls} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {errors.message && <p id="message-err" className="mt-1 text-sm font-semibold text-manx">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-[14px_4px_14px_4px] border-2 border-charcoal bg-honey px-7 py-3 text-base font-semibold text-charcoal shadow-[var(--shadow-soft)] transition-colors hover:bg-butter"
      >
        Send message
      </button>
    </form>
  );
}
