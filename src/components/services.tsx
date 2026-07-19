import {
  Cloud,
  Code2,
  Compass,
  RefreshCcw,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Product Engineering",
    description:
      "Full-stack web and mobile applications built on modern, maintainable architecture — from zero to one or beyond.",
  },
  {
    icon: Sparkles,
    title: "AI & Automation",
    description:
      "LLM-powered features, intelligent agents, and workflow automation that make your product — and your team — faster.",
  },
  {
    icon: Cloud,
    title: "Cloud & Platform",
    description:
      "Scalable infrastructure, CI/CD, and DevOps practices on AWS, GCP, or Vercel — built to handle real growth.",
  },
  {
    icon: Compass,
    title: "Fractional CTO",
    description:
      "Hands-on technical leadership — architecture reviews, hiring support, and roadmap strategy without a full-time hire.",
  },
  {
    icon: Rocket,
    title: "MVP Sprints",
    description:
      "A focused 4–6 week sprint to turn your idea into a working, testable product ready for real users.",
  },
  {
    icon: RefreshCcw,
    title: "Modernization",
    description:
      "Audit and rebuild legacy systems for performance, security, and long-term maintainability.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to ship, in one team."
          description="Pick a single sprint or plug us in end-to-end — we scope engagements around your outcome, not our org chart."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-white/20">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
