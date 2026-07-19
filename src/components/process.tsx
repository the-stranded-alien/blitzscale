import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Align on goals, constraints, and what success actually looks like.",
  },
  {
    number: "02",
    title: "Architect",
    description: "Design the technical approach and scope a concrete plan.",
  },
  {
    number: "03",
    title: "Build",
    description: "Ship in focused, weekly iterations with full visibility.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Test, harden, and deploy to production with confidence.",
  },
  {
    number: "05",
    title: "Scale",
    description: "Monitor, iterate, and grow the system as your traction grows.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How we work"
          description="A tight, repeatable loop that keeps engineering visible and outcomes predictable."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl border border-border bg-surface p-6">
                <span className="font-mono text-sm text-accent">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
