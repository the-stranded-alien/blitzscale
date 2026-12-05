import { Check } from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { Wobble } from "@/components/anime/wobble";

const models = [
  {
    name: "Project",
    tagline: "Best for a defined outcome",
    description:
      "A fixed-scope engagement, usually 2–8 weeks, to ship one thing: an MVP, a migration, an integration or an audit.",
    features: [
      "Fixed scope & price",
      "Working software every week",
      "Clear exit criteria",
    ],
    featured: false,
  },
  {
    name: "Embedded Team",
    tagline: "Best for growing product teams",
    description:
      "Senior engineers who join your team: your sprints, your tools, your standups. Scale up or down as the roadmap changes.",
    features: [
      "Senior engineers only",
      "Monthly, flexible commitment",
      "Direct Slack & GitHub access",
    ],
    featured: true,
  },
  {
    name: "Advisory",
    tagline: "Best for non-technical founders",
    description:
      "Fractional CTO and IT advisory: architecture reviews, vendor and tool choices, hiring help and technical due diligence.",
    features: [
      "Monthly or hourly retainer",
      "Architecture & code review",
      "Hiring & vendor support",
    ],
    featured: false,
  },
];

export function Engagements() {
  return (
    <section id="engagements" className="border-t-[3px] border-ink py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Engagements"
          title="Ways to work with us"
          description="Start with the model that fits today and switch when your needs change. No long lock-in."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:items-stretch">
          {models.map((model, i) => (
            <Reveal key={model.name} delay={i * 0.08} variant="pop" className={cn(model.featured && "lg:-mt-4 lg:mb-4")}>
              <Card
                className="brutal-lift relative flex h-full flex-col"
                sx={model.featured ? { backgroundColor: "var(--cobalt)", color: "#ffffff" } : undefined}
              >
                {model.featured ? (
                  <Wobble className="absolute -top-9 right-4 z-10" from={-3} to={4}>
                    <span className="brutal-sm block bg-lime px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                      Most flexible
                    </span>
                  </Wobble>
                ) : null}
                <div
                  className={cn(
                    "border-b-[3px] border-ink px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider",
                    model.featured ? "bg-ink text-lime" : "bg-surface-2 text-ink",
                  )}
                >
                  0{i + 1} / {model.tagline}
                </div>
                <CardContent sx={{ p: 3, display: "flex", flex: 1, flexDirection: "column" }}>
                  <Typography variant="h3" sx={{ fontSize: "2rem", textTransform: "uppercase", color: "inherit" }}>
                    {model.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    className="mt-3"
                    sx={{ color: model.featured ? "#ffffff" : "text.secondary" }}
                  >
                    {model.description}
                  </Typography>
                  <ul className="mt-6 flex-1 space-y-3">
                    {model.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-[15px] font-medium">
                        <span
                          aria-hidden
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink text-ink",
                            model.featured ? "bg-lime" : "bg-orange",
                          )}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href="#contact"
                    variant={model.featured ? "lime" : "secondary"}
                    className="mt-8 w-full"
                  >
                    Discuss this model
                  </ButtonLink>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
