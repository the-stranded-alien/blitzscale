import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { ArrowRight, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";

const badges = [
  "Senior engineers only",
  "Fixed-scope sprints",
  "Remote-first, global",
  "NDA-friendly",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 mask-fade-x [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-[20%] h-72 w-72 rounded-full bg-accent-2/25 blur-[100px]"
      />

      <Container className="relative">
        <Reveal>
          <div className="flex justify-center">
            <Chip
              icon={<Zap className="h-3.5 w-3.5 text-accent" fill="currentColor" />}
              label="Now booking Q4 2026 engagements"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <Typography
            variant="h1"
            color="text.primary"
            className="mx-auto mt-8 max-w-3xl text-balance text-center"
          >
            Software engineering, at blitz speed.
          </Typography>
        </Reveal>

        <Reveal delay={0.14}>
          <Typography
            variant="body1"
            color="text.secondary"
            className="mx-auto mt-6 max-w-xl text-balance text-center leading-relaxed sm:text-lg"
          >
            Blitzscale is a hands-on consultancy that partners with founders
            and product teams to design, build, and scale software — from
            first commit to production scale.
          </Typography>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="#contact">
              Start a project
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#process" variant="secondary">
              See how we work
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.26}>
          <Stack
            direction="row"
            spacing={1.25}
            useFlexGap
            className="mx-auto mt-16 max-w-3xl"
            sx={{ flexWrap: "wrap", justifyContent: "center" }}
          >
            {badges.map((badge) => (
              <Chip key={badge} label={badge} />
            ))}
          </Stack>
        </Reveal>
      </Container>
    </section>
  );
}
