import { ArrowRight } from "lucide-react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { brand } from "@/theme";

export function CtaBanner() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <Paper
            className="relative overflow-hidden px-8 py-16 text-center sm:px-16"
            sx={{ borderRadius: "24px", border: `1px solid ${brand.border}` }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
              style={{
                background: `radial-gradient(circle, ${brand.indigo}33, ${brand.pink}22 70%, transparent)`,
              }}
            />
            <div className="relative">
              <Typography variant="h2" color="text.primary" className="text-balance">
                Have a project in mind?
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                className="mx-auto mt-4 max-w-xl text-balance sm:text-lg"
              >
                Let&apos;s build something fast. Tell us where you&apos;re
                headed and we&apos;ll tell you how we can help you get there.
              </Typography>
              <div className="mt-8 flex justify-center">
                <ButtonLink href="#contact">
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </Paper>
        </Reveal>
      </Container>
    </section>
  );
}
