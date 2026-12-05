import Link from "next/link";
import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/logo";

const columns = [
  {
    title: "Company",
    links: [
      { label: "Services", href: "#services" },
      { label: "Specialities", href: "#specialities" },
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
    <footer className="border-t-[3px] border-ink bg-paper">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <Typography variant="body2" color="text.secondary" className="mt-5 max-w-sm">
              A new IT consultancy for founders and product teams who need
              to move fast without breaking things. Est. 2027.
            </Typography>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <Typography variant="h4" color="text.primary">
                {column.title}
              </Typography>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block border-2 border-transparent px-1 font-medium text-ink-2 transition-colors hover:border-ink hover:bg-lime hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <div aria-hidden className="overflow-hidden border-t-[3px] border-ink bg-ink">
        <p className="select-none whitespace-nowrap pt-[1.5vw] text-center font-display text-[13.5vw] font-black uppercase leading-[0.8] tracking-tighter text-orange">
          blitzscale
        </p>
      </div>

      <div className="border-t-[3px] border-ink bg-lime">
        <Container className="flex flex-col gap-2 py-4 font-mono text-xs font-bold uppercase tracking-wider sm:flex-row sm:items-center sm:justify-between">
          <span>© 2027 Blitzscale. All rights reserved.</span>
          <span>Built with Next.js, React, Tailwind CSS & MUI.</span>
        </Container>
      </div>
    </footer>
  );
}
