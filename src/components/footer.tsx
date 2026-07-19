import Link from "next/link";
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
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Zap className="h-4 w-4" fill="currentColor" />
              </span>
              blitzscale
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A hands-on software consultancy for founders and product teams
              who need to move fast without breaking things.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {column.title}
              </h3>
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

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Blitzscale. All rights reserved.</p>
          <p>Built with Next.js, React & Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
