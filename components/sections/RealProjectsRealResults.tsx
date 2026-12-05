"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Cpu,
  FileSpreadsheet,
  CheckCircle2,
  ExternalLink,
  Database,
  Terminal,
  Bot,
} from "lucide-react";
import { useLeadModal } from "@/components/providers/LeadModalContext";
import {
  Badge,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Separator,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";

type FilterTab = "all" | "sales" | "documents" | "voice" | "rag" | "swarms";

interface ProjectCardData {
  id: string;
  category: FilterTab;
  categoryLabel: string;
  industry: string;
  title: string;
  solution: string;
  diagramType: "pipeline" | "hub" | "radar" | "cluster" | "chart" | "triad";
  metrics: { label: string; value: string }[];
  techStack: string[];
  clientQuote: string;
}

const PROJECTS_DATA: ProjectCardData[] = [
  {
    id: "p1",
    category: "sales",
    categoryLabel: "Sales & Outreach",
    industry: "B2B SaaS",
    title: "Autonomous B2B Lead Prospecting & Outreach Agent",
    solution:
      "Enriches verified leads via Apollo, drafts personalized outreach with Claude, and books meetings straight into HubSpot.",
    diagramType: "pipeline",
    metrics: [
      { value: "4.8×", label: "Booking Rate" },
      { value: "14K+", label: "Leads Scored" },
      { value: "85%", label: "Time Saved" },
    ],
    techStack: ["Python", "LangChain", "HubSpot", "FastAPI"],
    clientQuote:
      "Our sales calendar stays booked weeks ahead without manual cold outreach.",
  },
  {
    id: "p2",
    category: "documents",
    categoryLabel: "Document OCR",
    industry: "Logistics",
    title: "Multi-Format Invoice & PO Reconciliation Engine",
    solution:
      "Extracts vendor PDF line items with AWS Textract, verifies PO numbers, and syncs directly into QuickBooks.",
    diagramType: "hub",
    metrics: [
      { value: "99.8%", label: "OCR Accuracy" },
      { value: "3.4s", label: "Per Invoice" },
      { value: "0", label: "Manual Entry" },
    ],
    techStack: ["AWS Textract", "Python", "n8n", "PostgreSQL"],
    clientQuote:
      "Invoices that took two days now reconcile in under four seconds cleanly.",
  },
  {
    id: "p3",
    category: "voice",
    categoryLabel: "Voice AI",
    industry: "Healthcare",
    title: "Sub-300ms Conversational Voice Reception Agent",
    solution:
      "Answers live clinic calls via Twilio SIP and ElevenLabs, triages patient needs, and schedules appointments 24/7.",
    diagramType: "radar",
    metrics: [
      { value: "280ms", label: "Voice Latency" },
      { value: "94.2%", label: "Resolved" },
      { value: "24/7", label: "Live Answer" },
    ],
    techStack: ["Twilio SIP", "Deepgram", "ElevenLabs", "FastAPI"],
    clientQuote:
      "Patients speak naturally and our missed-call rate dropped immediately.",
  },
  {
    id: "p4",
    category: "rag",
    categoryLabel: "RAG Vault",
    industry: "FinTech",
    title: "Zero-Hallucination Enterprise Knowledge Assistant",
    solution:
      "Indexes policy docs into a private Qdrant vector vault with strict citation guardrails for instant Tier-1 support.",
    diagramType: "cluster",
    metrics: [
      { value: "78%", label: "Auto-Resolved" },
      { value: "0.0%", label: "Hallucination" },
      { value: "1.2s", label: "Reply Speed" },
    ],
    techStack: ["Qdrant", "LlamaIndex", "GPT-4o", "Next.js"],
    clientQuote:
      "Accurate, cited answers cut ticket turnaround from hours to seconds.",
  },
  {
    id: "p5",
    category: "sales",
    categoryLabel: "Content Engine",
    industry: "Media & EdTech",
    title: "Automated Multi-Channel Content Pipeline",
    solution:
      "Ingests one long-form video with Whisper, detects viral hooks, and schedules 20+ formatted social assets via Make.",
    diagramType: "chart",
    metrics: [
      { value: "10×", label: "Asset Output" },
      { value: "15m", label: "Turnaround" },
      { value: "+340%", label: "Reach Growth" },
    ],
    techStack: ["Whisper AI", "Claude 3.5", "Make", "Python"],
    clientQuote:
      "We publish thirty assets weekly from one recording with zero manual editing.",
  },
  {
    id: "p6",
    category: "swarms",
    categoryLabel: "Multi-Agent",
    industry: "E-Commerce",
    title: "Multi-Agent Swarm for ERP & Inventory Ops",
    solution:
      "Coordinates specialized inventory, pricing, and dispatch agents across warehouses with automatic retry failover.",
    diagramType: "triad",
    metrics: [
      { value: "6.8K", label: "Daily Ops" },
      { value: "100%", label: "Private VPC" },
      { value: "99.9%", label: "Uptime SLA" },
    ],
    techStack: ["LangGraph", "Python", "AWS VPC", "PostgreSQL"],
    clientQuote:
      "Inventory reconciles automatically across warehouses without manual spreadsheets.",
  },
];

function DiagramSchematic({ type }: { type: ProjectCardData["diagramType"] }) {
  return (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-muted/50 p-4">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 font-bold text-primary">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {type === "pipeline" && "PIPELINE_EXEC: ACTIVE"}
          {type === "hub" && "OCR_ORCHESTRATOR"}
          {type === "radar" && "VOICE_SIP_STREAM"}
          {type === "cluster" && "QDRANT_VECTOR_VAULT"}
          {type === "chart" && "CONTENT_SYNDICATION"}
          {type === "triad" && "MULTI_AGENT_SWARM"}
        </span>
        <span className="text-muted-foreground">LIVE</span>
      </div>

      {type === "radar" ? (
        <div className="my-auto flex h-12 items-center justify-center gap-1.5">
          {[35, 65, 30, 88, 50, 95, 70, 42, 82, 98, 60, 45, 85, 35].map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [`${h}%`, `${Math.max(20, (h * 1.3) % 100)}%`, `${h}%`] }}
              transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.07 }}
              className="w-1.5 rounded-full bg-primary"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      ) : (
        <div className="my-auto flex items-center justify-between gap-2 px-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-primary shadow-2xs">
            {type === "hub" ? (
              <FileSpreadsheet className="h-4 w-4" />
            ) : type === "triad" ? (
              <Bot className="h-4 w-4" />
            ) : (
              <Database className="h-4 w-4" />
            )}
          </div>
          <div className="h-0.5 flex-1 bg-gradient-to-r from-primary/30 via-primary to-primary/30" />
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200 bg-accent text-primary shadow-2xs">
            <Cpu className="h-5 w-5" />
          </div>
          <div className="h-0.5 flex-1 bg-gradient-to-r from-primary/30 via-emerald-500 to-emerald-500/40" />
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600 shadow-2xs">
            <CheckCircle2 className="h-4 w-4" />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
        <span>STATUS: PRODUCTION</span>
        <span className="font-bold text-emerald-600">100% SYNCED</span>
      </div>
    </div>
  );
}

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sales", label: "Sales" },
  { id: "documents", label: "Documents" },
  { id: "voice", label: "Voice" },
  { id: "rag", label: "RAG" },
  { id: "swarms", label: "Swarms" },
];

export default function RealProjectsRealResults() {
  const { openLeadModal } = useLeadModal();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  return (
    <section
      id="case-studies"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div id="real-projects" className="absolute -top-24" />
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Strict h2 + muted p */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <Badge variant="subtle" className="mb-3 uppercase tracking-wider text-[11px]">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Case Studies &amp; Blueprints</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.5rem]">
            Real Projects, <span className="text-primary">Real Results</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Inspect live system blueprints, performance metrics, and outcomes built for production teams.
          </p>

          {/* Uniform shadcn Filter Tabs */}
          <div className="mt-7 flex justify-center overflow-x-auto no-scrollbar py-1">
            <Tabs
              value={activeFilter}
              onValueChange={(v) => setActiveFilter(v as FilterTab)}
              className="w-auto"
            >
              <TabsList>
                {FILTER_TABS.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Balanced 2-Column Case Study Cards (Smooth Fade, Zero Layout Shake) */}
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredProjects.map((project) => (
            <div key={project.id} className="h-full">
              <Card className="group flex h-full flex-col justify-between rounded-2xl border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift">
                  <div>
                    <CardHeader className="p-6 pb-4">
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <Badge variant="subtle" className="text-[11px]">
                          <Zap className="h-3 w-3 text-primary" />
                          <span>{project.categoryLabel}</span>
                        </Badge>
                        <span className="font-mono text-[11px] font-medium text-muted-foreground">
                          {project.industry}
                        </span>
                      </div>

                      <DiagramSchematic type={project.diagramType} />

                      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2">
                        {project.title}
                      </h3>
                    </CardHeader>

                    <CardContent className="px-6 pb-5">
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm line-clamp-2">
                        {project.solution}
                      </p>

                      <blockquote className="mt-4 rounded-xl border border-border bg-muted/40 px-4 py-3 text-xs font-medium text-foreground/85 line-clamp-2">
                        &ldquo;{project.clientQuote}&rdquo;
                      </blockquote>

                      <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-border bg-muted/30 p-2.5"
                          >
                            <div className="font-mono text-base font-extrabold text-primary sm:text-lg">
                              {metric.value}
                            </div>
                            <div className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </div>

                  <div>
                    <Separator />
                    <CardFooter className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="rounded-md px-2 py-0.5 font-mono text-[10px]"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-full"
                        onClick={() =>
                          openLeadModal({
                            title: `Deploy: ${project.title}`,
                            source: `Case Studies Card (${project.categoryLabel})`,
                            defaultNote: `Requesting architecture blueprint similar to ${project.title}.`,
                          })
                        }
                      >
                        <span>Deploy Similar</span>
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </CardFooter>
                  </div>
              </Card>
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA Strip: Strict h3 + p */}
        <Card className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border-border bg-muted/40 p-6 sm:p-8 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50 text-primary">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground sm:text-lg">
                Have a Custom or Complex Business Workflow?
              </h3>
              <p className="mt-1 max-w-xl text-xs text-muted-foreground sm:text-sm">
                We architect bespoke agents for your internal APIs and databases with full Git handover.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/projects"
              className={cn(buttonVariants({ variant: "outline", size: "pill" }))}
            >
              <span>All Projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-primary" />
            </Link>
            <Button
              type="button"
              variant="default"
              size="pill"
              onClick={() =>
                openLeadModal({
                  title: "Custom AI Architecture Audit",
                  source: "Real Projects Bottom Banner",
                  defaultNote: "Requesting an architectural feasibility assessment.",
                })
              }
            >
              <span>Request Audit</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
