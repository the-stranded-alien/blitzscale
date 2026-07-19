import { Eye, ShieldCheck, Timer, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";

const principles = [
  {
    icon: Users,
    title: "Senior engineers only",
    description:
      "No junior bench and no bait-and-switch — the people who scope the work are the people who build it.",
  },
  {
    icon: Eye,
    title: "Radical transparency",
    description:
      "Shared boards, weekly demos, and direct Slack access. You always know exactly where things stand.",
  },
  {
    icon: Timer,
    title: "Fixed scope, fixed price",
    description:
      "Sprints, where possible, so surprises stay technical — never financial.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    description:
      "Reviewed, tested, and documented like we're the ones maintaining it in three years — because you might ask us to.",
  },
];

export function Principles() {
  return (
    <section id="principles" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Approach"
          title="What you can expect"
          description="We're a new studio with an old-fashioned idea: do excellent, honest engineering work."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-2/15 text-accent-2">
                  <principle.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
