import Typography from "@mui/material/Typography";
import { ArrowRight, ArrowDownRight, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { HeroHeadline } from "@/components/anime/hero-headline";
import { Wobble } from "@/components/anime/wobble";
import Magnet from "@/components/reactbits/Magnet";
import CountUp from "@/components/reactbits/CountUp";

const badges = ["Senior engineers only", "Fixed-scope sprints", "Remote-first, global", "NDA-friendly"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b-[3px] border-ink pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-[0.13]" />

      <Container className="relative">
        <div className="grid items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="brutal-sm inline-flex items-center gap-2 bg-surface px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping bg-orange opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 bg-orange" />
                </span>
                New for 2027 · Booking Q1 engagements
              </span>
            </Reveal>

            <HeroHeadline />

            <Reveal delay={0.55}>
              <Typography variant="body1" color="text.secondary" className="mt-8 max-w-xl text-balance sm:text-lg">
                Blitzscale is a new IT consultancy for founders and growing teams.
                We design, build, secure and run your software, cloud and AI
                systems, with{" "}
                <span className="mark font-semibold text-ink">senior engineers on every engagement</span>.
              </Typography>
            </Reveal>

            <Reveal delay={0.7}>
              <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                <Magnet padding={70} magnetStrength={5} maxOffset={14}>
                  <ButtonLink href="#contact" className="!px-7 !py-3.5">
                    Start a project
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </ButtonLink>
                </Magnet>
                <ButtonLink href="#process" variant="secondary" className="!px-7 !py-3.5">
                  See how we work
                  <ArrowDownRight className="h-4 w-4" strokeWidth={2.5} />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.8} variant="pop" className="lg:col-span-4">
            <div className="relative">
              <Wobble className="absolute -top-7 -right-3 z-10">
                <div className="brutal bg-lime px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider">
                  ✱ Senior only
                </div>
              </Wobble>
              <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 border-[3px] border-ink bg-cobalt" />
              <div className="brutal relative bg-surface">
                <div className="flex items-center justify-between border-b-[3px] border-ink bg-ink px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-lime">
                  <span>blitz.2027</span>
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="h-3 w-3 border-2 border-lime bg-orange" />
                    <span className="h-3 w-3 border-2 border-lime bg-lime" />
                    <span className="h-3 w-3 border-2 border-lime bg-cobalt" />
                  </span>
                </div>
                <dl className="grid grid-cols-2">
                  <Stat label="Founded" className="border-r-[3px] border-b-[3px]">
                    <CountUp from={2000} to={2027} mode="roll" duration={1.6} delay={1} />
                  </Stat>
                  <Stat label="Senior engineers" className="border-b-[3px]">
                    <CountUp to={100} suffix="%" mode="roll" duration={1.4} delay={1.1} />
                  </Stat>
                  <Stat label="Working demos" className="border-r-[3px]">
                    Weekly
                  </Stat>
                  <Stat label="Now booking">Q1 &apos;27</Stat>
                </dl>
                <div className="flex items-center gap-2 border-t-[3px] border-ink bg-orange px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                  <Zap className="h-3.5 w-3.5" fill="currentColor" />
                  New consultancy. Senior team.
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.9}>
          <ul className="mt-16 flex flex-wrap gap-3">
            {badges.map((badge, i) => (
              <li
                key={badge}
                className="brutal-sm px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider"
                style={{ backgroundColor: i === 1 ? "var(--lime)" : "#ffffff" }}
              >
                ✱ {badge}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

function Stat({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`border-ink p-5 ${className}`}>
      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">{label}</dt>
      <dd className="mt-1 flex items-baseline font-display text-3xl font-black tabular-nums">{children}</dd>
    </div>
  );
}
