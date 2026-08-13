import {
  Bot,
  Cloud,
  MessagesSquare,
  Megaphone,
  ShieldCheck,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/reveal";
import { brand } from "@/theme";

type Speciality = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
};

const specialities: Speciality[] = [
  {
    icon: Bot,
    title: "AI & Agentic Systems",
    description:
      "RAG pipelines, multi-agent protocols, and orchestration — designed and governed for production.",
    tags: [
      "RAG",
      "MCP",
      "A2A",
      "Agentic Systems",
      "Agentic Automation",
      "AI Security & Governance",
      "Temporal",
      "LangGraph",
      "n8n",
    ],
  },
  {
    icon: Megaphone,
    title: "Marketing, Ads & Analytics",
    description:
      "Ad-platform automation and clean, compliant event tracking from click to conversion.",
    tags: ["Ads Automation", "RudderStack", "GTM", "Tracking", "OneTrust"],
  },
  {
    icon: MessagesSquare,
    title: "Workspace & Collaboration",
    description:
      "Deep integrations across the chat, email, and productivity tools your team already runs on.",
    tags: ["Slack", "Google Workspace", "Microsoft Entra", "Office Suite", "SendGrid"],
  },
  {
    icon: ShieldCheck,
    title: "Identity & Security",
    description:
      "SSO, passwordless auth, and role-based access — the security layer done right, not bolted on.",
    tags: ["Keycloak", "Auth0", "Okta", "SSO / IdP", "Passkeys", "MFA", "RBAC"],
  },
  {
    icon: Cloud,
    title: "Cloud, Infra & CI/CD",
    description:
      "Infrastructure as code and CI/CD — including AI-assisted checks — on AWS or GCP.",
    tags: ["AWS", "GCP", "IaC", "CI/CD", "AI-Assisted Pipelines"],
  },
  {
    icon: Workflow,
    title: "Data Engineering",
    description:
      "Scrapers, ETL, and processing jobs that turn raw data into something your product can use.",
    tags: ["Scrapers", "Data Pipelines", "Data Processing"],
  },
  {
    icon: Wrench,
    title: "Internal Tools & Automation",
    description:
      "Custom internal tools and automations that take manual work off your team's plate.",
    tags: ["Internal Tools", "Workflow Automation"],
  },
];

export function Specialities() {
  return (
    <section id="specialities" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Specialities"
          title="Deep expertise, wherever your stack takes us."
          description="From agentic AI to the identity layer that secures it — here's where we spend most of our time."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialities.map((speciality, i) => (
            <Reveal key={speciality.title} delay={(i % 3) * 0.08}>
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
                    <speciality.icon className="h-5 w-5" />
                  </Box>
                  <Typography variant="h3" color="text.primary" className="mt-5">
                    {speciality.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" className="mt-2">
                    {speciality.description}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    className="mt-4"
                    sx={{ flexWrap: "wrap" }}
                  >
                    {speciality.tags.map((tag) => (
                      <Chip key={tag} label={tag} size="small" />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
