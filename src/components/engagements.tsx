import { Check } from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { alpha } from "@mui/material/styles";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { brand } from "@/theme";

const models = [
  {
    name: "Sprint",
    tagline: "Best for validating an idea",
    description:
      "A fixed-scope, 2–6 week engagement to ship a defined outcome — an MVP, a feature, or a migration.",
    features: [
      "Fixed scope & price",
      "Working software every week",
      "Clear exit criteria",
    ],
    featured: false,
  },
  {
    name: "Embedded Team",
    tagline: "Best for scaling product teams",
    description:
      "A dedicated pod of engineers embedded in your team — your sprints, your tools, your standups.",
    features: [
      "Senior engineers, ready in ~2 weeks",
      "Scales up or down with your roadmap",
      "Direct Slack & GitHub access",
    ],
    featured: true,
  },
  {
    name: "Advisory",
    tagline: "Best for non-technical founders",
    description:
      "Fractional CTO support — architecture reviews, technical due diligence, and roadmap guidance on retainer.",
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
    <section id="engagements" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Engagements"
          title="Ways to work with us"
          description="No bloated retainers by default — start with the model that fits, and change your mind later."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {models.map((model, i) => (
            <Reveal key={model.name} delay={i * 0.08}>
              <Card
                className="flex h-full flex-col"
                sx={
                  model.featured
                    ? {
                        backgroundColor: brand.surface2,
                        borderColor: alpha(brand.indigo, 0.4),
                        boxShadow: `0 0 60px -15px ${alpha(brand.indigo, 0.35)}`,
                      }
                    : undefined
                }
              >
                <CardContent sx={{ p: 4, display: "flex", flex: 1, flexDirection: "column" }}>
                  {model.featured ? (
                    <Chip
                      label="Most flexible"
                      color="primary"
                      size="small"
                      className="mb-4 w-fit"
                    />
                  ) : null}
                  <Typography variant="h3" color="text.primary" sx={{ fontSize: "1.25rem" }}>
                    {model.name}
                  </Typography>
                  <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }} className="mt-1">
                    {model.tagline}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" className="mt-4">
                    {model.description}
                  </Typography>
                  <List disablePadding sx={{ mt: 3, flex: 1 }}>
                    {model.features.map((feature) => (
                      <ListItem key={feature} disableGutters disablePadding sx={{ alignItems: "flex-start", py: 0.6 }}>
                        <ListItemIcon sx={{ minWidth: 26, mt: "3px" }}>
                          <Check className="h-4 w-4 shrink-0" />
                        </ListItemIcon>
                        <ListItemText
                          primary={feature}
                          slotProps={{ primary: { variant: "body2", color: "text.primary" } }}
                        />
                      </ListItem>
                    ))}
                  </List>
                  <ButtonLink
                    href="#contact"
                    variant={model.featured ? "primary" : "secondary"}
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
