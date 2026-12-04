"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Badge, Button, Card, CardContent } from "@/components/ui";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How does TCB's AI Orchestration integrate with our legacy enterprise systems?",
    answer:
      "Our AI orchestration engine connects directly to your existing tech stack via secure enterprise RESTful APIs, bidirectional webhooks, event-driven message brokers (Kafka/RabbitMQ), and n8n pipelines. Whether you rely on Salesforce, SAP, Oracle, custom SQL data warehouses, or bespoke proprietary tools, we integrate with zero downtime and strict adherence to your network boundary policies.",
    category: "Architecture & Integration",
  },
  {
    id: "faq-2",
    question: "How fast can an enterprise-grade AI agent or workflow be built and deployed?",
    answer:
      "Standard operational workflows (such as multi-channel lead qualification or automated billing dispute triage) are typically ready for staging within 3 to 5 business days. Complex multi-agent RAG vector architectures, autonomous voice telephony systems, and custom ERP synchronizations typically achieve full production deployment within 2 to 3 weeks.",
    category: "Deployment Timelines",
  },
  {
    id: "faq-3",
    question: "How is our proprietary corporate data protected during LLM reasoning?",
    answer:
      "Security and compliance are non-negotiable. We deploy isolated, tenant-dedicated vector datastores (Pinecone / Qdrant) with end-to-end AES-256 and TLS 1.3 encryption. We utilize enterprise zero-data-retention agreements with LLM providers—ensuring your customer records, internal code, and business intelligence are never stored or used to train third-party public foundation models.",
    category: "Data Privacy & Governance",
  },
  {
    id: "faq-4",
    question: "What latency and natural conversational capabilities do AI Voice agents provide?",
    answer:
      "Our autonomous voice systems achieve ultra-low response latency under 350ms using optimized streaming neural speech-to-text (Deepgram/Twilio), high-throughput LLM reasoning, and natural emotional voice synthesis (ElevenLabs/Vapi). Systems intelligently handle ambient noise, mid-sentence human interruptions, dynamic CRM lookups, and deterministic escalation to human agents.",
    category: "Voice Telephony & Real-Time AI",
  },
  {
    id: "faq-5",
    question: "What are the recurring cloud hosting and LLM token operational costs?",
    answer:
      "We operate on a 100% transparent direct-infrastructure model. AWS/GCP cloud resources and direct LLM API usage tokens are billed directly to your corporate accounts. We never apply agency markups or hidden margin fees on your compute or tokens.",
    category: "Cost & Infrastructure",
  },
  {
    id: "faq-6",
    question: "Do we retain full intellectual property and source code ownership?",
    answer:
      "Yes, completely. Upon final delivery and sign-off, all custom agent source code, workflow definitions, Docker deployment manifests, and vector schema configurations are transferred directly to your organization's internal GitHub repositories. You maintain 100% IP ownership with zero vendor lock-in.",
    category: "Intellectual Property & Handover",
  },
];

export default function FAQ() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
          <Badge variant="subtle" className="mb-4 uppercase tracking-wider text-[11px]">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Frequently Asked Questions</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.5rem]">
            Frequently Asked{" "}
            <span className="text-primary">
              Questions
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Clear answers on integration, security, timelines, and full source code ownership.
          </p>
        </div>

        {/* shadcn Accordion */}
        <Accordion defaultValue="faq-1">
          {FAQS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-primary">
                  {faq.category}
                </span>
                <h3 className="text-base font-semibold text-foreground sm:text-lg">
                  {faq.question}
                </h3>
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-3xl">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Consultation Callout Card */}
        <Card className="mt-12 overflow-hidden rounded-3xl border-border bg-gradient-to-r from-accent/70 via-card to-muted/50 shadow-card">
          <CardContent className="flex flex-col items-center justify-between gap-6 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-foreground">
                Have a proprietary architecture or custom security requirement?
              </h3>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                Our enterprise solution architects evaluate your existing infrastructure, data residency constraints, and API topologies under strict NDA.
              </p>
            </div>
            <Button
              type="button"
              size="pill"
              className="shrink-0 h-11 px-6 shadow-soft"
              onClick={() =>
                openLeadModal({
                  title: "Schedule Technical Consultation",
                  source: "FAQ Architecture Help Banner",
                  defaultNote:
                    "Inquiring about custom enterprise AI orchestration and compliance requirements.",
                })
              }
            >
              <span>Consult a Lead Architect</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
