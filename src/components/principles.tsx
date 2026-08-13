import { Eye, ShieldCheck, Timer, Users } from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";
import { brand } from "@/theme";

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
              <Card className="h-full">
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      height: 44,
                      width: 44,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "12px",
                      bgcolor: alpha(brand.pink, 0.15),
                      color: "secondary.main",
                    }}
                  >
                    <principle.icon className="h-5 w-5" />
                  </Box>
                  <Typography variant="h3" color="text.primary" className="mt-5">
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
