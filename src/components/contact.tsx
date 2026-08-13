import { Mail, MapPin } from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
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
            <Card className="flex h-full flex-col">
              <CardContent sx={{ p: 4, display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <Typography variant="h3" color="text.primary">
                    Direct contact
                  </Typography>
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
                  <Typography variant="h4" color="text.primary">
                    Follow along
                  </Typography>
                  <div className="mt-4 flex gap-3">
                    {socials.map((social) => (
                      <IconButton
                        key={social.label}
                        component="a"
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        sx={{
                          border: "1px solid",
                          borderColor: "divider",
                          color: "text.secondary",
                          "&:hover": { borderColor: "rgba(244,244,245,0.25)", color: "text.primary" },
                        }}
                      >
                        <social.icon className="h-4 w-4" />
                      </IconButton>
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
