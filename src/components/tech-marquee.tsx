"use client";

import { Fragment } from "react";
import { Zap } from "lucide-react";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";

const rows = [
  [
    "AI Agents",
    "LLM Applications",
    "RAG Pipelines",
    "MCP Servers",
    "Agentic Workflows",
    "Claude",
    "OpenAI",
    "Gemini",
    "Vector Search",
    "AI Evals & Guardrails",
  ],
  [
    "Cloud Platforms",
    "AWS",
    "Google Cloud",
    "Kubernetes",
    "Infrastructure as Code",
    "Serverless",
    "Data Pipelines",
    "Data Warehouses",
    "Observability",
  ],
  [
    "Identity & SSO",
    "Zero-Trust Security",
    "Workflow Automation",
    "CI/CD",
    "Internal Tools",
    "CRM & GTM Systems",
    "Product Analytics",
    "Legacy Modernization",
  ],
];

function Row({ items }: { items: string[] }) {
  return (
    <span className="inline-flex items-center gap-6">
      {items.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <Zap className="h-[0.6em] w-[0.6em] shrink-0 text-orange" fill="currentColor" />
        </Fragment>
      ))}
    </span>
  );
}

/** Tech stack ticker: React Bits ScrollVelocity, speeding up and skewing with scroll. */
export function TechMarquee() {
  return (
    <section aria-label="Technologies we use" className="relative z-10 overflow-hidden py-8">
      <div className="-mx-4 -rotate-[1.5deg] border-y-[3px] border-ink bg-ink py-5">
        <ScrollVelocity
          texts={rows.map((row) => (
            <Row key={row[0]} items={row} />
          ))}
          velocity={55}
          numCopies={4}
          gap={24}
          skewWithVelocity={8}
          outlineAlternate
          fontSize="clamp(1.75rem, 4.2vw, 3.25rem)"
          fontWeight={900}
          color="var(--lime)"
          className="font-display uppercase"
          parallaxClassName="py-1.5"
          scrollerClassName="!font-display !drop-shadow-none"
        />
      </div>
    </section>
  );
}
