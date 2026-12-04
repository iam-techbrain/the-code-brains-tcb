"use client";

import { motion } from "motion/react";
import {
  TrendingUp,
  FileText,
  MessageSquare,
  Repeat,
  PhoneCall,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Card, CardContent, CardFooter, CardHeader, Badge, Button, Separator } from "@/components/ui";
import { cn } from "@/lib/utils";

type AIServiceItem = {
  id: string;
  number: string;
  category: string;
  badge: string;
  title: string;
  shortDescription: string;
  keyBenefits: string[];
  techStack: string;
  icon: React.ComponentType<{ className?: string }>;
  featured?: boolean;
};

const CORE_SERVICES: AIServiceItem[] = [
  {
    id: "whatsapp-automation",
    number: "01",
    category: "Customer Communication & CRM",
    badge: "Enterprise Messaging API",
    title: "WhatsApp Business Automation",
    shortDescription:
      "Instant replies, lead qualification, 24/7 triage, and live CRM sync on WhatsApp.",
    keyBenefits: [
      "Instant WhatsApp replies — zero missed leads",
      "Automated lead scoring & live team alerts",
      "Direct sync with Sheets, CRM & payments",
    ],
    techStack: "WhatsApp Cloud API + Make.com / n8n + Webhooks",
    icon: MessageSquare,
    featured: true,
  },
  {
    id: "voice-ai",
    number: "02",
    category: "Telephony & Conversational AI",
    badge: "Sub-350ms Telephony",
    title: "Real-Time Voice AI Reception",
    shortDescription:
      "Natural voice agents that answer calls, qualify leads, and book calendar slots 24/7.",
    keyBenefits: [
      "Answers inbound calls instantly 24/7",
      "Sub-350ms natural voice conversation flow",
      "Auto-books calendar slots & updates CRM",
    ],
    techStack: "Twilio SIP + ElevenLabs Turbo + Deepgram + Python",
    icon: PhoneCall,
    featured: true,
  },
  {
    id: "custom-ai-agents",
    number: "03",
    category: "Autonomous Intelligence",
    badge: "Autonomous Reasoning",
    title: "Custom Autonomous AI Agents",
    shortDescription:
      "Purpose-built agents for multi-step research, decision logic, and lead processing.",
    keyBenefits: [
      "100% tailored to your internal workflows",
      "Deterministic guardrails for safe execution",
      "Full source code ownership — zero markups",
    ],
    techStack: "Python + LangChain / LangGraph + Claude 3.5 + OpenAI",
    icon: TrendingUp,
  },
  {
    id: "sheets-sales-alerts",
    number: "04",
    category: "Data Sync & Business Intelligence",
    badge: "Live Data Intelligence",
    title: "Google Sheets & Sales Alerts",
    shortDescription:
      "Sync platforms into live Sheets with revenue tracking and instant Slack/WhatsApp alerts.",
    keyBenefits: [
      "Real-time two-way platform & Sheets sync",
      "Automated daily revenue & KPI alerts",
      "Zero manual bookkeeping or data re-entry",
    ],
    techStack: "Google Sheets API + Custom Webhooks + Python + Slack Alert API",
    icon: FileText,
  },
  {
    id: "social-media-ads",
    number: "05",
    category: "Marketing Automation",
    badge: "Unified Control Hub",
    title: "Social Media & Ads Hub",
    shortDescription:
      "One control hub to schedule posts, manage creatives, and track campaigns automatically.",
    keyBenefits: [
      "Schedule content across channels at once",
      "Centralized ad alerts from one dashboard",
      "Saves hours weekly on marketing ops",
    ],
    techStack: "Meta Graph API + Multi-Platform REST APIs + Make.com Hub",
    icon: Repeat,
  },
  {
    id: "zapier-make-complex",
    number: "06",
    category: "Enterprise Integration",
    badge: "Complex Workflow Specialist",
    title: "Zapier & Make Orchestration",
    shortDescription:
      "Resilient multi-app pipelines built to handle complex edge cases reliably 24/7.",
    keyBenefits: [
      "Conditional routing with auto-retry recovery",
      "Cleanly transforms messy app payloads",
      "Production-grade pipelines running 24/7",
    ],
    techStack: "Zapier Webhooks + Make.com (Integromat) + Custom API Scripts",
    icon: Zap,
    featured: true,
  },
];

export default function AIAgentsListSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-b border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div id="solutions-catalog" className="absolute -top-24" />
      <div id="ai-agents-catalog" className="absolute -top-24" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <Badge variant="subtle" className="mb-3">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Enterprise AI Services Catalog</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.5rem]">
            Core AI Services &amp;{" "}
            <span className="text-primary">
              Solutions
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Custom AI agents and workflows built around your business — private cloud deployed with zero lock-in.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <Card
                  className={cn(
                    "group flex h-full flex-col justify-between rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-lift",
                    service.featured
                      ? "border-brand-300/80 bg-gradient-to-b from-accent/60 via-card to-card"
                      : "border-border bg-card hover:border-brand-300"
                  )}
                >
                  <div>
                    <CardHeader className="p-6 pb-3">
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-200/80 bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="font-mono text-xs font-bold text-muted-foreground">
                            #{service.number}
                          </span>
                        </div>
                        <Badge variant="subtle" className="text-[10px]">
                          {service.badge}
                        </Badge>
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        {service.category}
                      </span>
                      <h3 className="mt-1 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2 min-h-[3.25rem]">
                        {service.title}
                      </h3>
                    </CardHeader>

                    <CardContent className="px-6 pb-5">
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm line-clamp-2 min-h-[2.75rem]">
                        {service.shortDescription}
                      </p>

                      <div className="mt-5 space-y-2 rounded-xl border border-border/80 bg-muted/50 p-4">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Key Business Benefits
                        </span>
                        {service.keyBenefits.map((benefit) => (
                          <div
                            key={benefit}
                            className="flex items-start gap-2 text-xs font-medium text-foreground/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </div>

                  <div>
                    <Separator />
                    <CardFooter className="flex items-center justify-between gap-3 px-6 py-4">
                      <span
                        className="max-w-[165px] truncate font-mono text-[10px] text-muted-foreground"
                        title={service.techStack}
                      >
                        {service.techStack}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary"
                        onClick={() =>
                          openLeadModal({
                            title: `Commission: ${service.title}`,
                            source: `Services Catalog - ${service.title}`,
                            planName: service.title,
                            defaultNote: `Requesting custom architecture review for ${service.title}.`,
                          })
                        }
                      >
                        <span>Get Service</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </CardFooter>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
