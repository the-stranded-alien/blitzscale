import {
  Activity,
  BarChart3,
  Calendar,
  Database,
  Fingerprint,
  Mailbox,
  Megaphone,
  MessagesSquare,
  Mic,
  MonitorPlay,
  MousePointerClick,
  Send,
  Target,
  Users,
  Warehouse,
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

type Integration = {
  icon: LucideIcon;
  title: string;
  description: string;
  tools: string[];
};

const integrations: Integration[] = [
  {
    icon: Database,
    title: "CRM",
    description:
      "Your system of record. Leads, contacts, accounts, and opportunities synced with consistent governance.",
    tools: ["Salesforce", "HubSpot"],
  },
  {
    icon: Megaphone,
    title: "Marketing Automation",
    description:
      "Campaigns, nurtures, and engagement mapped cleanly to the CRM and the pipeline they create.",
    tools: ["Marketo", "HubSpot", "Pardot", "Eloqua"],
  },
  {
    icon: Send,
    title: "Sales Automation",
    description:
      "Sequences, outreach, and deal activity tied directly to how pipeline moves.",
    tools: ["Outreach", "Salesloft", "Gong", "Breakout"],
  },
  {
    icon: MessagesSquare,
    title: "Messaging & Chat",
    description:
      "Conversational signals and website chat aligned to the right accounts and opportunities.",
    tools: ["Slack", "Microsoft Teams", "Qualified", "Intercom"],
  },
  {
    icon: Target,
    title: "ABM & Account Intelligence",
    description:
      "Intent and account signals that route your funnel and prioritize the accounts in-market now.",
    tools: ["6sense", "Demandbase", "ZoomInfo"],
  },
  {
    icon: Activity,
    title: "Customer Success & Product Usage",
    description:
      "Adoption, retention, and usage signals folded into full-funnel and expansion visibility.",
    tools: ["Mixpanel", "PostHog"],
  },
  {
    icon: Users,
    title: "Buyer & Contact Data",
    description:
      "Firmographics and verified people that enrich every account and contact in the funnel.",
    tools: [
      "ZoomInfo",
      "Apollo",
      "Clearbit",
      "People Data Labs",
      "Autobound",
      "Bitscale.ai",
      "LimaData",
      "MixRank",
    ],
  },
  {
    icon: Mailbox,
    title: "Direct Mail",
    description:
      "Offline touches sent and measured next to every other channel on the timeline.",
    tools: ["Sendoso"],
  },
  {
    icon: MousePointerClick,
    title: "Paid Marketing",
    description:
      "Spend, impressions, clicks, and conversions from every ad platform connected to pipeline and revenue.",
    tools: [
      "Google Ads",
      "LinkedIn Ads",
      "Meta Ads",
      "Microsoft Ads",
      "Twitter (X) Ads",
      "Reddit",
    ],
  },
  {
    icon: Fingerprint,
    title: "Deanonymization",
    description:
      "Resolve anonymous traffic into named accounts and contacts you can act on.",
    tools: ["Clearbit", "Snitcher", "ZoomInfo", "Apollo", "RB2B"],
  },
  {
    icon: BarChart3,
    title: "Analytics, Web & Engagement",
    description:
      "Web, product, and engagement analytics stitched to the accounts and journeys behind them.",
    tools: [
      "Google Analytics",
      "Adobe Analytics",
      "Mixpanel",
      "PostHog",
      "Google Search Console",
    ],
  },
  {
    icon: Warehouse,
    title: "Data Lakes & Warehouses",
    description:
      "Ingest at scale and push pre-computed tables back into the warehouse you already run.",
    tools: ["Snowflake", "BigQuery", "Databricks", "Amazon Redshift", "Postgres"],
  },
  {
    icon: MonitorPlay,
    title: "Interactive Demos",
    description:
      "Interactive-demo engagement folded into account intent and funnel visibility.",
    tools: ["Navattic"],
  },
  {
    icon: Mic,
    title: "Call Recorders & Notetakers",
    description:
      "Calls, transcripts, and sentiment become first-class touchpoints on the timeline.",
    tools: ["Gong", "Chorus", "Goodmeetings"],
  },
  {
    icon: Calendar,
    title: "Email & Calendar",
    description:
      "Email and calendar activity synced to the right contacts, accounts, and opportunities.",
    tools: ["Outlook", "Gmail", "Google Calendar", "Google Workspace", "Microsoft 365"],
  },
];

export function Integrations() {
  return (
    <section id="integrations" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Integrations"
          title="One data layer across your entire GTM stack."
          description="We connect the systems revenue teams already run — so every signal lands on the same timeline, against the same account."
        />

        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {integrations.map((integration, i) => (
            <Reveal
              key={integration.title}
              delay={(i % 3) * 0.08}
              className="mb-5 break-inside-avoid"
            >
              <Card>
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
                    <integration.icon className="h-5 w-5" />
                  </Box>
                  <Typography variant="h3" color="text.primary" className="mt-5">
                    {integration.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" className="mt-2">
                    {integration.description}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    className="mt-4"
                    sx={{ flexWrap: "wrap" }}
                  >
                    {integration.tools.map((tool) => (
                      <Chip key={tool} label={tool} size="small" />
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
