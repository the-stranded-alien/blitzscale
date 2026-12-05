import { Mail, MapPin } from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";

const info = [
  { icon: Mail, label: "contact@blitzscale.dev", href: "mailto:contact@blitzscale.dev" },
  { icon: MapPin, label: "Remote-first, worldwide", href: undefined },
];

const socials = [
  { icon: XIcon, label: "X / Twitter", href: "https://x.com/blitzscaledev" },
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/blitzscaledev" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/company/blitzscaledev" },
];

export function Contact() {
  return (
    <section id="contact" className="border-t-[3px] border-ink bg-surface-2 py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's talk"
          description="Tell us about your project. We reply within one business day, and the first call is free."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <Card className="flex h-full flex-col" sx={{ backgroundColor: "var(--ink)", color: "var(--bg-app)" }}>
              <CardContent sx={{ p: 4, display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <Typography variant="h4" sx={{ color: "var(--lime)" }}>
                    Direct contact
                  </Typography>
                  <ul className="mt-6 space-y-5">
                    {info.map((item) => (
                      <li key={item.label} className="flex items-center gap-3 font-display text-lg font-extrabold sm:text-xl">
                        <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-paper bg-orange text-ink">
                          <item.icon className="h-4 w-4" strokeWidth={2.5} />
                        </span>
                        {item.href ? (
                          <a href={item.href} className="break-all underline decoration-lime decoration-[3px] underline-offset-4 hover:bg-lime hover:text-ink">
                            {item.label}
                          </a>
                        ) : (
                          item.label
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  <Typography variant="h4" sx={{ color: "var(--lime)" }}>
                    Follow along
                  </Typography>
                  <div className="mt-4 flex gap-3">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className="flex h-11 w-11 items-center justify-center border-[3px] border-paper bg-ink text-paper shadow-[4px_4px_0_0_var(--lime)] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-lime hover:text-ink"
                      >
                        <social.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            <Card>
              <CardContent sx={{ p: 4 }}>
                <ContactForm />
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
