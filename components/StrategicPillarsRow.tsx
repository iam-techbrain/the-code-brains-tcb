"use client";

import { motion } from "motion/react";
import { Globe, Server, Eye } from "lucide-react";
import { SpotlightCard, Badge } from "@/components/ui";

const STRATEGIC_PILLARS = [
  {
    icon: Globe,
    step: "01",
    title: "Rapid Time-to-Value",
    description:
      "Production AI agents and pipelines deployed to your private cloud in under 14 days.",
  },
  {
    icon: Server,
    step: "02",
    title: "Zero-Touch Operational Automation",
    description:
      "Event-driven pipelines automate lead triage, invoices, CRM sync, and follow-ups 24/7.",
  },
  {
    icon: Eye,
    step: "03",
    title: "Predictive Telemetry & Full IP Ownership",
    description:
      "100% Git source code handover with full observability and zero recurring agency markups.",
  },
];

export default function StrategicPillarsRow() {
  return (
    <section className="border-b border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-12 max-w-3xl"
        >
          <Badge variant="subtle" className="mb-3">
            Strategic Foundation
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.45rem]">
            Build a future-ready business with{" "}
            <span className="text-primary">
              zero friction
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Enterprise-grade reliability, clean code ownership, and predictable delivery.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STRATEGIC_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: "easeOut" }}
              >
                <SpotlightCard className="group h-full p-7 transition-all hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-200/80 bg-accent text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6 stroke-[1.75]" />
                    </div>
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      /{pillar.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
