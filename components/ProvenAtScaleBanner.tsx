"use client";

import { motion } from "motion/react";
import {
  MessageSquare,
  PhoneCall,
  Bot,
  FileSpreadsheet,
  Workflow,
  CheckCircle2,
  Zap,
  Layers,
} from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, Badge, Separator } from "@/components/ui";

export default function ProvenAtScaleBanner() {
  const highLevelPillars = [
    {
      title: "AI & Workflow Automation Fusion",
      category: "Core Architecture",
      badge: "AI + Zapier & Make",
      description:
        "Fuse LLM reasoning directly into Zapier, Make, and n8n pipelines so business workflows run autonomously.",
      icon: Layers,
      highlight: "Unified Intelligence",
    },
    {
      title: "Autonomous Voice Calling Bots",
      category: "Voice Telephony",
      badge: "Sub-350ms Latency",
      description:
        "Real-time voice agents that answer inbound calls, qualify leads, and book calendar slots naturally 24/7.",
      icon: PhoneCall,
      highlight: "24/7 Live Reception",
    },
    {
      title: "Custom Autonomous AI Agents",
      category: "Autonomous Intelligence",
      badge: "Custom Engineering",
      description:
        "Purpose-built AI agents with deterministic guardrails for research, document analysis, and lead routing.",
      icon: Bot,
      highlight: "Deterministic Execution",
    },
    {
      title: "Zapier & Make Problem Solving",
      category: "Advanced Integration",
      badge: "Deep Integration",
      description:
        "Multi-branch logic, custom webhooks, and self-healing retries that solve complex bottlenecks across apps.",
      icon: Workflow,
      highlight: "Multi-App Mastery",
    },
    {
      title: "Google Sheets Sales Intelligence",
      category: "Data & Alert Systems",
      badge: "Real-Time Telemetry",
      description:
        "Sync websites and databases to Google Sheets with live revenue tracking and instant WhatsApp or Slack alerts.",
      icon: FileSpreadsheet,
      highlight: "Live Sales Sync",
    },
    {
      title: "WhatsApp & Omnichannel Ops",
      category: "Messaging & Campaigns",
      badge: "Omnichannel Command",
      description:
        "Automated WhatsApp Business API workflows for instant qualification, CRM sync, and omnichannel campaigns.",
      icon: MessageSquare,
      highlight: "Instant Engagement",
    },
  ];

  const executiveStats = [
    { value: "7+", label: "Client Projects Delivered", hint: "Live client builds" },
    { value: "11+", label: "Automations Deployed", hint: "Zapier, Make, n8n & AI" },
    { value: "24/7", label: "Autonomous Execution", hint: "Zero manual intervention" },
    { value: "100%", label: "Direct Code Ownership", hint: "Your cloud, zero markups" },
  ];

  return (
    <section className="relative overflow-hidden border-y border-slate-200/80 bg-[#F4F7FC] px-4 py-16 text-slate-900 sm:px-6 sm:py-24 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-full max-w-5xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <Badge variant="subtle" className="mb-4 px-3.5 py-1 uppercase tracking-wider text-[11px]">
            <Zap className="h-3.5 w-3.5 text-primary" />
            <span>Enterprise AI &amp; Workflow Orchestration</span>
          </Badge>
          <h2 className="mx-auto max-w-3xl font-display text-2xl font-extrabold tracking-[-0.01em] text-slate-900 sm:text-3xl lg:text-[2.45rem] leading-tight">
            Fusing Custom AI Agents with{" "}
            <span className="text-primary">Workflow Automation</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Autonomous voice bots, WhatsApp ops, and complex Zapier, Make &amp; n8n pipelines built for scale.
          </p>
        </motion.div>

        {/* Clean White Executive Stats Strip */}
        <div className="mt-10 mb-12 grid grid-cols-2 gap-4 text-left lg:grid-cols-4">
          {executiveStats.map((st) => (
            <Card
              key={st.label}
              className="rounded-2xl border-slate-200/90 bg-white p-5 shadow-card"
            >
              <div className="font-display text-2xl font-extrabold text-primary sm:text-3xl">
                {st.value}
              </div>
              <div className="mt-1.5 text-xs font-bold leading-snug text-slate-900 sm:text-sm">
                {st.label}
              </div>
              <div className="mt-1 font-mono text-[10px] text-slate-500">
                {st.hint}
              </div>
            </Card>
          ))}
        </div>

        {/* 6 Clean White Capability Cards */}
        <div className="grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {highLevelPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Card className="group flex h-full flex-col justify-between rounded-2xl border-slate-200/90 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lift">
                  <div>
                    <CardHeader className="p-6 pb-3">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <Badge variant="subtle" className="text-[10px]">
                          {pillar.badge}
                        </Badge>
                      </div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                        {pillar.category}
                      </div>
                      <h3 className="mt-1 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-lg line-clamp-2">
                        {pillar.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="px-6 pb-4">
                      <p className="text-xs leading-relaxed text-slate-600 sm:text-sm line-clamp-2">
                        {pillar.description}
                      </p>
                    </CardContent>
                  </div>

                  <div>
                    <Separator />
                    <CardFooter className="flex items-center justify-between px-6 py-4 text-[11px]">
                      <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{pillar.highlight}</span>
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        Enterprise Grade
                      </span>
                    </CardFooter>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs text-slate-600 shadow-xs">
          <span className="font-semibold text-slate-900">Enterprise AI &amp; Automation</span>
          <span className="text-slate-300">&bull;</span>
          <span>Zapier, Make &amp; n8n Experts</span>
          <span className="text-slate-300">&bull;</span>
          <span className="font-semibold text-primary">100% Direct Code Ownership</span>
        </div>
      </div>
    </section>
  );
}
