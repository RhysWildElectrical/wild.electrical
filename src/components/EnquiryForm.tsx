"use client";

import Script from "next/script";
import { FormEvent, useEffect, useRef, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type TrackingWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  turnstile?: {
    render: (el: HTMLElement, options: { sitekey: string }) => string;
    reset: (id: string) => void;
    remove: (id: string) => void;
  };
};

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  function showTurnstile() {
    const { turnstile } = window as TrackingWindow;
    if (!siteKey || !turnstile || !widgetRef.current || widgetId.current) return;
    widgetId.current = turnstile.render(widgetRef.current, { sitekey: siteKey });
  }

  useEffect(() => {
    return () => {
      if (widgetId.current) (window as TrackingWindow).turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot field — bots tend to fill every input, real users never see it.
    if (data.get("company")) {
      setStatus("success");
      form.reset();
      return;
    }

    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      suburb: data.get("suburb"),
      message: data.get("message"),
      turnstileToken: data.get("cf-turnstile-response"),
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || "Something went wrong sending your enquiry.");
      }

      (window as TrackingWindow).gtag?.("event", "conversion", {
        send_to: "AW-18484002372/NCimCI_L9tUdEMT87e1E",
      });

      setStatus("success");
      form.reset();
    } catch (err) {
      // Each token only works once, so get a fresh one before a retry.
      if (widgetId.current) (window as TrackingWindow).turnstile?.reset(widgetId.current);
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border-2 border-wild-sky bg-wild-sky/10 p-6 text-center">
        <p className="font-display text-xl text-wild-purple">Thanks, got it!</p>
        <p className="mt-2 text-sm text-wild-ink/80">
          Your enquiry has been sent. We&apos;ll be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold">
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-wild-ink outline-none focus:border-wild-pink focus:ring-2 focus:ring-wild-pink/30"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-semibold">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-wild-ink outline-none focus:border-wild-pink focus:ring-2 focus:ring-wild-pink/30"
          />
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-wild-ink outline-none focus:border-wild-pink focus:ring-2 focus:ring-wild-pink/30"
          />
        </div>
        <div>
          <label htmlFor="suburb" className="mb-1 block text-sm font-semibold">
            Suburb
          </label>
          <input
            id="suburb"
            name="suburb"
            type="text"
            className="w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-wild-ink outline-none focus:border-wild-pink focus:ring-2 focus:ring-wild-pink/30"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold">
          Tell us a bit about the job
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 5}
          className="w-full rounded-lg border border-black/15 bg-white px-4 py-2.5 text-wild-ink outline-none focus:border-wild-pink focus:ring-2 focus:ring-wild-pink/30"
        />
      </div>

      {siteKey && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={showTurnstile}
          />
          <div ref={widgetRef} />
        </>
      )}

      {status === "error" && (
        <p className="text-sm font-semibold text-wild-pink">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-wild-pink px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
