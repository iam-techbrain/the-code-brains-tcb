"use client";

import { motion } from "motion/react";
import { ArrowRight, PhoneCall, Workflow, Database } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { SpotlightCard, Button, Badge, Separator } from "@/components/ui";

const TRIO_ITEMS = [
  {
    icon: PhoneCall,
    tag: "Voice AI",
    title: "Autonomous Voice Telephony",
    description:
      "Low-latency AI voice agents for inbound reception, 24/7 lead qualification, and appointment booking.",
    ctaText: "Explore Voice AI",
    modalSubject: "Autonomous Voice Telephony Agent",
  },
  {
    icon: Workflow,
    tag: "Orchestration",
    title: "Multi-System Workflow Orchestration",
    description:
      "Connect CRMs, billing tools, and Google Sheets with event-driven n8n and Make workflows.",
    ctaText: "View Workflows",
    modalSubject: "Enterprise Workflow Orchestration (n8n/Make)",
  },
  {
    icon: Database,
    tag: "Private RAG",
    title: "Enterprise RAG & Knowledge Vaults",
    description:
      "Turn private documents and databases into real-time vector search with zero hallucination.",
    ctaText: "Explore Knowledge RAG",
    modalSubject: "Enterprise RAG Vector Knowledge Vault",
  },
];

export default function SubHeroTrioCards() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="border-b border-slate-200/80 bg-gradient-to-b from-white to-[#F4F6FB]/70 px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge variant="subtle" className="mb-3">
            Core Architecture Paths
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-slate-950 sm:text-3xl lg:text-[2.5rem] leading-tight">
            Accelerate operations with{" "}
            <span className="text-primary">
              intelligent automation
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Three core systems engineered around your existing stack and private cloud.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRIO_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: "easeOut" }}
                className="h-full"
              >
                <SpotlightCard className="group flex h-full flex-col justify-between rounded-3xl border-white/90 bg-white/85 p-6 sm:p-7 shadow-[0_14px_40px_-18px_rgba(15,23,42,0.12)] backdrop-blur-md transition-all hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-lift">
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-200/80 bg-indigo-50 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary" className="text-[10px]">
                        {item.tag}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-primary line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7">
                    <Separator className="mb-5" />
                    <Button
                      type="button"
                      variant="default"
                      size="pill"
                      onClick={() =>
                        openLeadModal({
                          title: `Consultation: ${item.title}`,
                          source: `Trio Card - ${item.title}`,
                          planName: item.modalSubject,
                        })
                      }
                    >
                      <span>{item.ctaText}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Button>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
