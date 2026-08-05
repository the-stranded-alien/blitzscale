"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const links = [
  { href: "#services", label: "Services" },
  { href: "#specialities", label: "Specialities" },
  { href: "#integrations", label: "Integrations" },
  { href: "#process", label: "Process" },
  { href: "#engagements", label: "Engagements" },
  { href: "#principles", label: "Approach" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="#top"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <Zap className="h-4 w-4" fill="currentColor" />
          </span>
          blitzscale
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="#contact">Start a project</ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-border bg-background md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-base text-muted transition-colors hover:bg-white/[0.06] hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink href="#contact" className="mt-2" onClick={() => setOpen(false)}>
              Start a project
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
