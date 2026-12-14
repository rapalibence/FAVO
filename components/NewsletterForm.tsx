"use client";

import { useState, type FormEvent } from "react";
import type { Copy } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { UI } from "@/lib/ui";

type Status = "idle" | "sending" | "done" | "error";

export default function NewsletterForm({ cta, lang }: { cta: Copy["cta"]; lang: Lang }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), company: data.get("company") }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="form-block w-form">
      {status !== "done" && (
        <form id="email-form" name="email-form" className="form" onSubmit={onSubmit} noValidate={false}>
          <div>
            <h3 className="heading-h3">{cta.newsletterTitle}</h3>
          </div>
          <div className="div-block-2">
            <label htmlFor="email" className="sr-only">
              {UI[lang].emailLabel}
            </label>
            <input
              className="text-field w-input"
              maxLength={256}
              name="email"
              placeholder={cta.placeholder}
              type="email"
              id="email"
              autoComplete="email"
              required
            />
            {/* Spamcsapda – valódi látogató nem látja */}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />
            <input
              type="submit"
              className="submit-button w-button"
              value={status === "sending" ? cta.submitting : cta.submit}
              disabled={status === "sending"}
            />
          </div>
        </form>
      )}
      <div className="success-message w-form-done" role="status" style={{ display: status === "done" ? "block" : "none" }}>
        <div>{cta.success}</div>
      </div>
      <div className="error-message w-form-fail" role="alert" style={{ display: status === "error" ? "block" : "none" }}>
        <div>{cta.error}</div>
      </div>
    </div>
  );
}
