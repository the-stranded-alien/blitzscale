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
    <Box component="form" onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="name"
          label="Name"
          required
          fullWidth
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          placeholder="Ada Lovelace"
        />
        <TextField
          id="email"
          type="email"
          label="Email"
          required
          fullWidth
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          placeholder="ada@company.com"
        />
      </div>

      <TextField
        id="company"
        label="Company"
        fullWidth
        value={values.company}
        onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
        placeholder="Company or project name"
      />

      <TextField
        id="details"
        label="Project details"
        required
        fullWidth
        multiline
        rows={4}
        value={values.details}
        onChange={(e) => setValues((v) => ({ ...v, details: e.target.value }))}
        placeholder="What are you looking to build?"
      />

      <Button type="submit" variant="contained" color="primary" className="w-full sm:w-auto">
        Send message
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <Typography variant="caption" color="text.secondary" component="p">
        Opens your email client, addressed to {CONTACT_EMAIL}.
      </Typography>
    </Box>
  );
}
