"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const CONTACT_EMAIL = "contact@blitzscale.dev";

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    details: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = `New project inquiry — ${values.company || values.name || "Blitzscale"}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Company: ${values.company}`,
      "",
      values.details,
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="name"
            required
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            className="mt-1.5 w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted/60 focus:border-accent/50"
            placeholder="Ada Lovelace"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            className="mt-1.5 w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted/60 focus:border-accent/50"
            placeholder="ada@company.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="text-sm font-medium text-foreground">
          Company
        </label>
        <input
          id="company"
          value={values.company}
          onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
          className="mt-1.5 w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted/60 focus:border-accent/50"
          placeholder="Company or project name"
        />
      </div>

      <div>
        <label htmlFor="details" className="text-sm font-medium text-foreground">
          Project details
        </label>
        <textarea
          id="details"
          required
          rows={4}
          value={values.details}
          onChange={(e) => setValues((v) => ({ ...v, details: e.target.value }))}
          className="mt-1.5 w-full resize-none rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted/60 focus:border-accent/50"
          placeholder="What are you looking to build?"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 sm:w-auto"
      >
        Send message
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-xs text-muted">
        Opens your email client, addressed to {CONTACT_EMAIL}.
      </p>
    </form>
  );
}
