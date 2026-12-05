"use client";

import { useState } from "react";
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/logo";

const links = [
  { href: "#services", label: "Services" },
  { href: "#specialities", label: "Specialities" },
  { href: "#integrations", label: "Integrations" },
  { href: "#process", label: "Process" },
  { href: "#engagements", label: "Engagements" },
  { href: "#principles", label: "Approach" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar disableGutters sx={{ minHeight: 72 }}>
        <Container className="flex h-[72px] w-full items-center justify-between gap-6">
          <Logo onClick={() => setOpen(false)} />

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-2 border-transparent px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-lime"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Box sx={{ display: { xs: "none", lg: "block" } }}>
            <ButtonLink href="#contact">Start a project</ButtonLink>
          </Box>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="brutal-sm flex h-11 w-11 items-center justify-center bg-lime text-ink lg:hidden"
          >
            {open ? <X className="h-6 w-6" strokeWidth={2.5} /> : <Menu className="h-6 w-6" strokeWidth={2.5} />}
          </button>
        </Container>
      </Toolbar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 300, pt: 12, pb: 4 }} className="flex h-full flex-col gap-2 px-6">
          {[...links, { href: "#contact", label: "Contact" }].map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between border-[3px] border-ink bg-surface px-4 py-3 font-display text-lg font-extrabold uppercase text-ink transition-colors hover:bg-lime"
              onClick={() => setOpen(false)}
            >
              {link.label}
              <span className="font-mono text-xs font-bold text-muted">0{i + 1}</span>
            </Link>
          ))}
          <ButtonLink href="#contact" className="mt-4" onClick={() => setOpen(false)}>
            Start a project
          </ButtonLink>
        </Box>
      </Drawer>
    </AppBar>
  );
}
