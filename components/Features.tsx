"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Cpu,
  PhoneCall,
  MessageSquare,
  Repeat,
  TrendingUp,
  FileText,
  ShieldCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Card, CardContent, CardFooter, CardHeader, Badge, Button, Separator, Tabs, TabsList, TabsTrigger } from "@/components/ui";

type AICapability = {
  icon: LucideIcon;
  tag: string;
  category: "Growth" | "Operations" | "Voice" | "Support";
  title: string;
  description: string;
  stat: string;
  statLabel: string;
};

const AI_CAPABILITIES: AICapability[] = [
  {
    icon: TrendingUp,
    tag: "B2B Outreach",
    category: "Growth",
    title: "AI-Powered Sales & Lead Generation",
    description:
      "Finds high-intent B2B leads, personalizes outreach sequences, and books meetings straight to your calendar.",
    stat: "4.8x",
    statLabel: "Higher Meeting Booking Rate",
  },
  {
    icon: FileText,
    tag: "Back-Office",
    category: "Operations",
    title: "AI Document & Workflow Automation",
    description:
      "Extracts structured data from PDFs, invoices, and contracts and syncs records into HubSpot and Sheets.",
    stat: "100%",
    statLabel: "Error-Free OCR Precision",
  },
  {
    icon: MessageSquare,
    tag: "Customer Support",
    category: "Support",
    title: "24/7 Intelligent Support Chatbots",
    description:
      "Trained on your private docs and FAQs to resolve customer tickets 24/7 with verified citations.",
    stat: "75%+",
    statLabel: "Automated Ticket Resolution",
  },
  {
    icon: Repeat,
    tag: "Content Engine",
    category: "Growth",
    title: "AI Content Pipelines & Repurposing",
    description:
      "Turns one video or podcast into short clips, SEO articles, and scheduled social threads automatically.",
    stat: "10x",
    statLabel: "Marketing Output Multiplier",
  },
  {
    icon: PhoneCall,
    tag: "Real-Time Telephony",
    category: "Voice",
    title: "Real-Time Voice AI Telephony Agents",
    description:
      "Human-sounding AI voice agents handling inbound calls, lead discovery, and bookings under 350ms latency.",
    stat: "0.28s",
    statLabel: "Ultra-Low Speech Latency",
  },
  {
    icon: ShieldCheck,
    tag: "Data Privacy",
    category: "Operations",
    title: "Dedicated Private Cloud Deployment",
    description:
      "Deployed directly to your AWS or GCP VPC with 100% Git code handover and zero platform markups.",
    stat: "100%",
    statLabel: "Client IP & Code Ownership",
  },
];

export default function Features() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const { openLeadModal } = useLeadModal();

  const categories = ["All", "Growth", "Operations", "Voice", "Support"];

  const filteredCapabilities =
    activeCategory === "All"
      ? AI_CAPABILITIES
      : AI_CAPABILITIES.filter(
          (c) => c.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <section
      id="features"
      className="relative overflow-hidden border-t border-border bg-muted/40 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="subtle" className="mb-4 px-3.5 py-1 uppercase tracking-wider text-[11px]">
            <Cpu className="h-3.5 w-3.5 text-primary" />
            <span>Enterprise AI Capabilities</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.5rem]">
            Autonomous Automation Built for{" "}
            <span className="text-primary">
              Scale
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Custom-engineered, production-tested, and deployed directly on your private infrastructure.
          </p>
        </div>

        {/* shadcn Tabs Filter */}
        <div className="mt-8 flex justify-center overflow-x-auto no-scrollbar py-1 sm:mt-10">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-auto">
            <TabsList>
              {categories.map((cat) => (
                <TabsTrigger key={cat} value={cat}>
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCapabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Card className="group flex h-full flex-col justify-between rounded-2xl border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift">
                  <div>
                    <CardHeader className="p-6 pb-3">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200/80 bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="h-5 w-5" />
                        </span>
                        <Badge variant="secondary" className="text-[10px]">
                          {cap.tag}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2 min-h-[3.25rem]">
                        {cap.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="px-6 pb-5">
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm line-clamp-2 min-h-[2.75rem]">
                        {cap.description}
                      </p>
                    </CardContent>
                  </div>

                  <div>
                    <Separator />
                    <CardFooter className="flex items-center justify-between px-6 py-4">
                      <div>
                        <span className="block font-display text-2xl font-black text-foreground">
                          {cap.stat}
                        </span>
                        <span className="text-[10px] font-medium text-muted-foreground">
                          {cap.statLabel}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary"
                        onClick={() =>
                          openLeadModal({
                            title: `Consultation: ${cap.title}`,
                            source: `Features Grid - ${cap.title}`,
                            planName: cap.title,
                            defaultNote: `Inquiring about ${cap.title} implementation.`,
                          })
                        }
                      >
                        <span>Deploy</span>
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
