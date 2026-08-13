"use client";

import { useState } from "react";
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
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
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar disableGutters sx={{ minHeight: 64 }}>
        <Container className="flex h-16 w-full items-center justify-between">
          <Link
            href="#top"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
            onClick={() => setOpen(false)}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 28,
                height: 28,
                borderRadius: "8px",
                bgcolor: "primary.main",
                color: "#fff",
              }}
            >
              <Zap className="h-4 w-4" fill="currentColor" />
            </Box>
            blitzscale
          </Link>

          <Stack direction="row" spacing={1} sx={{ display: { xs: "none", md: "flex" } }}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </Stack>

          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <ButtonLink href="#contact">Start a project</ButtonLink>
          </Box>

          <IconButton
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            sx={{ display: { md: "none" }, color: "text.primary" }}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </IconButton>
        </Container>
      </Toolbar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 280, pt: 4, pb: 4 }} className="flex h-full flex-col gap-1 px-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-3 text-base text-muted transition-colors hover:bg-white/[0.06] hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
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
