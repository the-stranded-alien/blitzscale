import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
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
              <Card className="relative h-full">
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="body2"
                    color="primary"
                    sx={{ fontFamily: "monospace" }}
                  >
                    {step.number}
                  </Typography>
                  <Typography variant="h3" color="text.primary" className="mt-4">
                    {step.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" className="mt-2">
                    {step.description}
                  </Typography>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
