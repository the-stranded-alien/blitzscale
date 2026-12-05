import {
  Cloud,
  Code2,
  Compass,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";
import { IconTile } from "@/components/ui/icon-tile";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Web apps, mobile apps, APIs and internal platforms, built on modern, maintainable architecture you can hand to any good team later.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description:
      "AWS and GCP set up properly: infrastructure as code, CI/CD, monitoring and cost control, ready for real traffic.",
  },
  {
    icon: Sparkles,
    title: "AI & Automation",
    description:
      "LLM features, agents and workflow automation that take repetitive work off your team, with guardrails and evaluation built in.",
  },
  {
    icon: ShieldCheck,
    title: "Identity & Security",
    description:
      "SSO, MFA, access control and security reviews, so the basics are right before your first enterprise customer asks.",
  },
  {
    icon: Compass,
    title: "IT Strategy & Fractional CTO",
    description:
      "Senior technical leadership on demand: architecture, vendor choices, hiring and a roadmap your board can follow.",
  },
  {
    icon: RefreshCcw,
    title: "Modernization",
    description:
      "Audit, migrate and rebuild legacy systems for performance, security and long-term maintainability.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Services"
          title="Your whole IT stack, one senior team."
          description="Start with a single project or bring us in end to end. We scope every engagement around your outcome, not our headcount."
        />

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08} variant="pop">
              <Card className="brutal-lift h-full">
                <CardContent sx={{ p: 3 }} className="group relative">
                  <span className="absolute right-5 top-5 font-mono text-xs font-bold text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <IconTile icon={service.icon} tone={i} />
                  <Typography variant="h3" color="text.primary" className="mt-6">
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" className="mt-2">
                    {service.description}
                  </Typography>
                  <span aria-hidden className="mt-6 block h-[3px] w-8 bg-ink transition-all duration-200 group-hover:w-20 group-hover:bg-orange" />
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
