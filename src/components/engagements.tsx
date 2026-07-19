import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const models = [
  {
    name: "Sprint",
    tagline: "Best for validating an idea",
    description:
      "A fixed-scope, 2–6 week engagement to ship a defined outcome — an MVP, a feature, or a migration.",
    features: [
      "Fixed scope & price",
      "Working software every week",
      "Clear exit criteria",
    ],
    featured: false,
  },
  {
    name: "Embedded Team",
    tagline: "Best for scaling product teams",
    description:
      "A dedicated pod of engineers embedded in your team — your sprints, your tools, your standups.",
    features: [
      "Senior engineers, ready in ~2 weeks",
      "Scales up or down with your roadmap",
      "Direct Slack & GitHub access",
    ],
    featured: true,
  },
  {
    name: "Advisory",
    tagline: "Best for non-technical founders",
    description:
      "Fractional CTO support — architecture reviews, technical due diligence, and roadmap guidance on retainer.",
    features: [
      "Monthly or hourly retainer",
      "Architecture & code review",
      "Hiring & vendor support",
    ],
    featured: false,
  },
];

export function Engagements() {
  return (
    <section id="engagements" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Engagements"
          title="Ways to work with us"
          description="No bloated retainers by default — start with the model that fits, and change your mind later."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {models.map((model, i) => (
            <Reveal key={model.name} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-2xl border p-8",
                  model.featured
                    ? "border-accent/40 bg-surface-2 shadow-[0_0_60px_-15px_rgba(215,255,61,0.25)]"
                    : "border-border bg-surface",
                )}
              >
                {model.featured ? (
                  <span className="mb-4 w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    Most flexible
                  </span>
                ) : null}
                <h3 className="text-xl font-semibold text-foreground">
                  {model.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {model.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {model.description}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {model.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-foreground/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href="#contact"
                  variant={model.featured ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  Discuss this model
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
