import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Zap } from "lucide-react";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "Studio",
    links: [
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Engagements", href: "#engagements" },
      { label: "Approach", href: "#principles" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "#contact" },
      { label: "Email", href: "mailto:contact@blitzscale.dev" },
      { label: "X / Twitter", href: "https://x.com/blitzscaledev" },
      { label: "GitHub", href: "https://github.com/blitzscaledev" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="#top"
              className="flex w-fit items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
            >
              <Box
                sx={{
                  display: "flex",
                  height: 28,
                  width: 28,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "8px",
                  bgcolor: "primary.main",
                  color: "#fff",
                }}
              >
                <Zap className="h-4 w-4" fill="currentColor" />
              </Box>
              blitzscale
            </Link>
            <Typography variant="body2" color="text.secondary" className="mt-4 max-w-sm">
              A hands-on software consultancy for founders and product teams
              who need to move fast without breaking things.
            </Typography>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <Typography variant="h4" color="text.primary">
                {column.title}
              </Typography>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Blitzscale. All rights reserved.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Built with Next.js, React, Tailwind CSS & MUI.
          </Typography>
        </div>
      </Container>
    </footer>
  );
}
