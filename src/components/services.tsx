import {
  Cloud,
  Code2,
  Compass,
  RefreshCcw,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";
import { brand } from "@/theme";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Product Engineering",
    description:
      "Full-stack web and mobile applications built on modern, maintainable architecture — from zero to one or beyond.",
  },
  {
    icon: Sparkles,
    title: "AI & Automation",
    description:
      "LLM-powered features, intelligent agents, and workflow automation that make your product — and your team — faster.",
  },
  {
    icon: Cloud,
    title: "Cloud & Platform",
    description:
      "Scalable infrastructure, CI/CD, and DevOps practices on AWS, GCP, or Vercel — built to handle real growth.",
  },
  {
    icon: Compass,
    title: "Fractional CTO",
    description:
      "Hands-on technical leadership — architecture reviews, hiring support, and roadmap strategy without a full-time hire.",
  },
  {
    icon: Rocket,
    title: "MVP Sprints",
    description:
      "A focused 4–6 week sprint to turn your idea into a working, testable product ready for real users.",
  },
  {
    icon: RefreshCcw,
    title: "Modernization",
    description:
      "Audit and rebuild legacy systems for performance, security, and long-term maintainability.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to ship, in one team."
          description="Pick a single sprint or plug us in end-to-end — we scope engagements around your outcome, not our org chart."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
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
                      bgcolor: alpha(brand.indigo, 0.1),
                      color: "primary.main",
                    }}
                  >
                    <service.icon className="h-5 w-5" />
                  </Box>
                  <Typography variant="h3" color="text.primary" className="mt-5">
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" className="mt-2">
                    {service.description}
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
