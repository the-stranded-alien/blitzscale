import { ArrowRight } from "lucide-react";
import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function CtaBanner() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="brutal relative overflow-hidden bg-orange px-8 py-16 sm:px-16 sm:py-20" style={{ boxShadow: "var(--shadow-lg)" }}>
            <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-20" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <Typography variant="h2" color="text.primary" className="text-balance">
                  Be one of our first clients.
                </Typography>
                <Typography variant="body1" className="mt-5 max-w-xl text-balance font-medium sm:text-lg" sx={{ color: "var(--ink)" }}>
                  We&apos;re booking our first engagements for Q1 2027. Tell us
                  what you need and we&apos;ll reply with a plan, not a sales pitch.
                </Typography>
              </div>
              <div className="flex">
                <ButtonLink href="#contact" variant="lime" className="!px-8 !py-4 !text-sm">
                  Book a free call
                  <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
