"use client";

import { motion } from "motion/react";
import { ArrowRight, Cloud, Code2, Lock, Activity, Sparkles } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { SpotlightCard, Badge, Button, Separator } from "@/components/ui";

const FOUR_CARDS = [
  {
    icon: Cloud,
    title: "Private Cloud Deployment",
    desc: "Runs directly on your own AWS or VPS cloud with zero recurring agency hosting markups.",
    badge: "AWS / GCP VPC",
  },
  {
    icon: Code2,
    title: "100% Source Code Handover",
    desc: "Full Git repo handover including Docker scripts, n8n workflows, and prompt templates.",
    badge: "Full IP Ownership",
  },
  {
    icon: Lock,
    title: "Zero Vendor Lock-in",
    desc: "Direct API ownership with OpenAI, Anthropic, Twilio, and Meta — 100% yours.",
    badge: "Zero Markup",
  },
  {
    icon: Activity,
    title: "Real-Time Telemetry & SLA",
    desc: "Live LangSmith and OpenTelemetry monitoring backed by dedicated architect SLA support.",
    badge: "99.9% SLA",
  },
];

export default function MultiToneCardsBand() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="border-b border-border bg-muted/40 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <Badge variant="subtle" className="mb-3 uppercase tracking-wider text-[11px]">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Engineering Standards</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Enterprise foundation built for scale and security
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Engineered to enterprise standards with strict governance, data isolation, and total autonomy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="h-full"
              >
                <SpotlightCard className="group flex h-full flex-col justify-between p-6 transition-all hover:-translate-y-1 hover:shadow-lift">
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200/80 bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="subtle" className="text-[10px]">
                        {card.badge}
                      </Badge>
                    </div>

                    <h3 className="text-base font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg line-clamp-2">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm line-clamp-2">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Separator className="mb-4" />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-auto px-0 text-primary hover:bg-transparent hover:text-brand-700"
                      onClick={() =>
                        openLeadModal({
                          title: `Enterprise Details: ${card.title}`,
                          source: `Multi-Tone Band - ${card.title}`,
                          defaultNote: `Inquiring about ${card.title} specifications.`,
                        })
                      }
                    >
                      <span>Explore details</span>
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
