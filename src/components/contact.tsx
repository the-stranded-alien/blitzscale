import { Mail, MapPin } from "lucide-react";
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
    <section id="contact" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk"
          description="Tell us about your project — we typically reply within one business day."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-8">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Direct contact
                </h3>
                <ul className="mt-6 space-y-4">
                  {info.map((item) => (
                    <li key={item.label} className="flex items-center gap-3 text-sm text-muted">
                      <item.icon className="h-4 w-4 shrink-0 text-accent" />
                      {item.href ? (
                        <a href={item.href} className="hover:text-foreground">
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
                <h3 className="text-sm font-semibold text-foreground">Follow along</h3>
                <div className="mt-4 flex gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-white/25 hover:text-foreground"
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-surface p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
