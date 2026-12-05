"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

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
    <Box component="form" onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="name" required={true}>Name</FieldLabel>
          <TextField
            id="name"
            required
            fullWidth
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            placeholder="Ada Lovelace"
          />
        </div>
        <div>
          <FieldLabel htmlFor="email" required={true}>Email</FieldLabel>
          <TextField
            id="email"
            type="email"
            required
            fullWidth
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            placeholder="ada@company.com"
          />
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="company" required={false}>Company</FieldLabel>
        <TextField
          id="company"
          fullWidth
          value={values.company}
          onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
          placeholder="Company or project name"
        />
      </div>

      <div>
        <FieldLabel htmlFor="details" required={true}>Project details</FieldLabel>
        <TextField
          id="details"
          required
          fullWidth
          multiline
          rows={4}
          value={values.details}
          onChange={(e) => setValues((v) => ({ ...v, details: e.target.value }))}
          placeholder="What are you looking to build?"
        />
      </div>

      <Button type="submit" variant="contained" color="primary" className="w-full sm:w-auto">
        Send message
        <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
      </Button>
      <Typography variant="caption" color="text.secondary" component="p" sx={{ fontWeight: 600 }}>
        Opens your email client, addressed to {CONTACT_EMAIL}.
      </Typography>
    </Box>
  );
}

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-ink"
    >
      {children}
      {required ? <span className="text-orange-ink"> *</span> : null}
    </label>
  );
}
