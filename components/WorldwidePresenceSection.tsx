"use client";

import { motion } from "motion/react";
import {
  Globe,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Award,
  Sparkles,
  Building2,
} from "lucide-react";
import { Badge, Card, Separator } from "@/components/ui";

const REGIONS = [
  {
    code: "US",
    country: "USA",
    region: "North America",
    specialty: "Enterprise AI Agents & Custom LLM Flows",
    status: "Active",
  },
  {
    code: "CA",
    country: "Canada",
    region: "North America",
    specialty: "SaaS Systems & Cloud Automation",
    status: "Active",
  },
  {
    code: "AE",
    country: "Dubai",
    region: "Middle East",
    specialty: "Voice Callers & Multilingual AI Bots",
    status: "Active",
  },
  {
    code: "SA",
    country: "Saudi Arabia",
    region: "Middle East",
    specialty: "Business Process & CRM Automation",
    status: "Active",
  },
  {
    code: "EU",
    country: "Europe",
    region: "European Union",
    specialty: "GDPR-Ready RAG & Support Pipelines",
    status: "Active",
  },
  {
    code: "AU",
    country: "Australia",
    region: "Oceania",
    specialty: "24/7 Support & Lead Qualification",
    status: "Active",
  },
  {
    code: "ZA",
    country: "South Africa",
    region: "Africa",
    specialty: "EdTech & Retail Workflow Automation",
    status: "Active",
  },
  {
    code: "IN",
    country: "India",
    region: "Asia Pacific",
    specialty: "HQ, Core R&D & Multi-Tenant Cloud",
    status: "HQ",
  },
];

export default function WorldwidePresenceSection() {
  return (
    <section
      id="worldwide"
      className="relative scroll-mt-24 overflow-hidden border-y border-border bg-muted/35 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header: Strict h2 + muted p */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="subtle" className="mb-3 uppercase tracking-wider text-[11px]">
            <Globe className="h-3.5 w-3.5 text-primary" />
            <span>Global Footprint</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Serving Clients <span className="text-primary">Worldwide</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Delivering custom AI agents and workflow automations across international time zones.
          </p>
        </div>

        {/* Highlight Banner: Strict h3 + p */}
        <Card className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl border-border bg-card p-5 text-center shadow-card md:flex-row md:text-left">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-accent text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground sm:text-base">
                Powered by Meta, Google, OpenAI &amp; n8n Enterprise Stack
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Production deployments built on Llama, Gemini, GPT-4o, and isolated private clouds.
              </p>
            </div>
          </div>

          <Badge variant="success" className="shrink-0 px-3.5 py-2 text-xs">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Government Registered Entity</span>
          </Badge>
        </Card>

        {/* Uniform 8-Card Regional Grid: Strict h3 + p */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REGIONS.map((item, idx) => (
            <motion.div
              key={item.country}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="h-full"
            >
              <Card className="group flex h-full min-h-[136px] flex-col justify-between rounded-2xl border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-accent text-xs font-extrabold text-primary transition-transform group-hover:scale-105">
                      {item.code}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                        {item.country}
                      </h3>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {item.region}
                      </span>
                    </div>
                  </div>

                  <Badge variant="secondary" className="px-2 py-0.5 text-[10px]">
                    {item.status}
                  </Badge>
                </div>

                <div className="mt-4">
                  <Separator className="mb-3" />
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <p className="text-xs font-medium leading-snug text-muted-foreground line-clamp-2">
                      {item.specialty}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4 text-primary" />
            <span>International Security Standards</span>
          </span>
          <span className="text-border">&bull;</span>
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="h-4 w-4 text-primary" />
            <span>Officially Registered Entity</span>
          </span>
          <span className="text-border">&bull;</span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-emerald-600" />
            <span>24/7 Global Uptime</span>
          </span>
        </div>
      </div>
    </section>
  );
}
