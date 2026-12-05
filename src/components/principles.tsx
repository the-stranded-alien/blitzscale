import { Eye, ShieldCheck, Timer, Users } from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";
import { IconTile } from "@/components/ui/icon-tile";

const principles = [
  {
    icon: Users,
    title: "Senior engineers only",
    description:
      "No junior bench and no bait-and-switch. The people who scope your project are the people who build it.",
  },
  {
    icon: Eye,
    title: "Radical transparency",
    description:
      "Shared boards, weekly demos and direct Slack access. You always know where things stand.",
  },
  {
    icon: Timer,
    title: "Fixed scope, fixed price",
    description:
      "Wherever we can, so any surprises stay technical, never financial.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    description:
      "Reviewed, tested and documented as if we'll be maintaining it in three years, because you might ask us to.",
  },
];

export function Principles() {
  return (
    <section id="principles" className="border-y-[3px] border-ink bg-lime py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Approach"
          title="New firm. Old-fashioned standards."
          description="We are a new consultancy launching in 2027. Every early client gets our full attention, and these four promises."
        />

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 0.08} variant="pop">
              <Card className="brutal-lift h-full">
                <CardContent sx={{ p: 3 }}>
                  <IconTile icon={principle.icon} tone={i} />
                  <Typography variant="h3" color="text.primary" className="mt-6">
                    {principle.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" className="mt-2">
                    {principle.description}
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
