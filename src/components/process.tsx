import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "A free first call to understand your goals, constraints and what success looks like.",
  },
  {
    number: "02",
    title: "Plan",
    description: "A written proposal with scope, architecture, timeline and a fixed price where possible.",
  },
  {
    number: "03",
    title: "Build",
    description: "Weekly iterations, a demo every week and full access to the code from day one.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Test, harden and ship to production, with documentation and a clean handover.",
  },
  {
    number: "05",
    title: "Support",
    description: "Stay on for upgrades, monitoring and new features, or take it in-house. Your call.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Process"
          title="How we work"
          description="Five steps, the same on every engagement, so you always know what happens next."
        />

        <ol className="brutal mt-16 grid bg-surface sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li
              key={step.number}
              className="group relative border-ink p-6 transition-colors duration-150 hover:bg-orange [&:not(:last-child)]:border-b-[3px] lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:last-child)]:border-r-[3px] sm:max-lg:odd:border-r-[3px]"
            >
              <Reveal delay={i * 0.09} variant="pop">
                <span className="font-display text-6xl font-black leading-none text-ink/15 transition-colors group-hover:text-ink">
                  {step.number}
                </span>
                <Typography variant="h3" color="text.primary" className="mt-6 uppercase">
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" className="mt-2 group-hover:text-ink">
                  {step.description}
                </Typography>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
