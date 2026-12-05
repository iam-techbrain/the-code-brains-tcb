"use client";

import { motion } from "motion/react";
import {
  Sparkles,
  Workflow,
  Cpu,
  Code2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
} from "lucide-react";
import { useLeadModal } from "@/components/providers/LeadModalContext";
import { Card, CardContent, Badge, Button, Separator } from "@/components/ui";

type RoadmapStep = {
  num: string;
  badge: string;
  title: string;
  timeline: string;
  description: string;
  deliverables: string[];
  icon: React.ComponentType<{ className?: string }>;
  align: "left" | "right";
};

const ROADMAP_STEPS: RoadmapStep[] = [
  {
    num: "1",
    badge: "Phase 01: Audit & Strategy",
    title: "Discovery & Strategic Workflow Audit",
    timeline: "Days 1–2",
    description:
      "We examine your operational bottlenecks, lead qualification gaps, legacy databases, and manual data entry tasks to engineer a precise architectural blueprint.",
    deliverables: [
      "Process discovery with senior AI solutions architect",
      "API topology & data residency security review",
      "ROI projection & technical feasibility specification",
    ],
    icon: Workflow,
    align: "left",
  },
  {
    num: "2",
    badge: "Phase 02: Architecture & Logic",
    title: "Custom Agent & Flow Architecture Blueprint",
    timeline: "Days 3–5",
    description:
      "Our architects design deterministic state machines, vector embedding chunking strategies, and strict constitutional guardrails to eliminate hallucination.",
    deliverables: [
      "Multi-agent state machine diagram & LangGraph schemas",
      "Vector search index schema (Pinecone / Qdrant)",
      "Zero-data-retention enterprise compliance mapping",
    ],
    icon: Cpu,
    align: "right",
  },
  {
    num: "3",
    badge: "Phase 03: Pro-Code Engineering",
    title: "Rapid Pro-Code & Node Development",
    timeline: "Days 6–10",
    description:
      "We code high-concurrency Python/FastAPI microservices, n8n orchestration pipelines, and ultra-low-latency voice telephony streaming runtimes.",
    deliverables: [
      "Custom voice telephony integration (<350ms Twilio/ElevenLabs)",
      "Bi-directional CRM & ERP synchronizations (HubSpot, Salesforce)",
      "Automated PDF invoice & document OCR parsing workers",
    ],
    icon: Code2,
    align: "left",
  },
  {
    num: "4",
    badge: "Phase 04: Validation & Private Cloud",
    title: "Adversarial Testing & Private Cloud Deployment",
    timeline: "Days 11–13",
    description:
      "We stress-test the agents with adversarial edge-case inputs, verify zero-hallucination accuracy against production data, and deploy to your AWS VPC.",
    deliverables: [
      "Automated integration test suites & latency benchmarks",
      "Direct deployment to your private AWS EC2 / Lambda VPC",
      "Isolated tenant encryption & OpenTelemetry tracing",
    ],
    icon: ShieldCheck,
    align: "right",
  },
  {
    num: "5",
    badge: "Phase 05: Ownership & Scale",
    title: "100% Source Code Handover & Team Onboarding",
    timeline: "Day 14 & Ongoing",
    description:
      "We transfer all Git repositories, Docker manifests, and API keys directly to your organization. Complete IP ownership with zero recurring agency markups.",
    deliverables: [
      "Complete Git repository & Docker deployment handover",
      "Live operational documentation & executive team training",
      "Dedicated senior architect SLA & performance monitoring",
    ],
    icon: Zap,
    align: "left",
  },
];

export default function HowItWorks() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <Badge variant="subtle" className="mb-3 uppercase tracking-wider text-[11px]">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>How It Works &bull; 5-Step Delivery Lifecycle</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.5rem]">
            Our 5-Step AI{" "}
            <span className="text-primary">
              Delivery Roadmap
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            From initial operations audit to private cloud launch in under 14 business days.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl space-y-10">
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-10 left-8 top-10 w-0.5 -translate-x-1/2 border-l-2 border-dashed border-brand-200 sm:left-1/2"
          />

          {ROADMAP_STEPS.map((step, idx) => {
            const isRight = step.align === "right";
            const Icon = step.icon;

            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col items-start gap-6 sm:flex-row sm:gap-10 ${
                  isRight ? "sm:flex-row-reverse" : ""
                }`}
              >
                <div className="absolute left-8 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl border-2 border-background bg-gradient-to-br from-primary to-brand-700 font-display text-2xl font-black text-white shadow-soft sm:left-1/2 sm:h-16 sm:w-16 sm:text-3xl">
                  {step.num}
                </div>

                <div className="w-full pl-16 sm:w-[calc(50%-3rem)] sm:pl-0">
                  <Card className="rounded-2xl border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift">
                    <CardContent className="p-6 sm:p-7">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <Badge variant="subtle" className="text-[10px] uppercase tracking-wider">
                          <Icon className="h-3 w-3 text-primary" />
                          <span>{step.badge}</span>
                        </Badge>
                        <span className="font-mono text-xs font-semibold text-muted-foreground">
                          {step.timeline}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold leading-snug text-foreground sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {step.description}
                      </p>

                      <Separator className="my-4" />

                      <div className="space-y-2">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Key Deliverables
                        </span>
                        {step.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2 text-xs font-medium text-foreground/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="hidden w-[calc(50%-3rem)] sm:block" />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Button
            type="button"
            size="lg"
            className="rounded-full px-8 h-12 shadow-soft"
            onClick={() =>
              openLeadModal({
                title: "Start Your AI Automation Roadmap",
                source: "How It Works 5-Step Roadmap CTA",
                defaultNote: "Ready to begin Phase 1: Strategic Architecture & Discovery Call.",
              })
            }
          >
            <span>Begin Phase 01: Book Discovery Call</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
