"use client";

import { ArrowRight } from "lucide-react";
import { useLeadModal } from "@/components/providers/LeadModalContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do your AI agents connect with our existing tools and CRM?",
    answer:
      "We connect directly through secure APIs, webhooks, and n8n/Make workflows. Whether you use HubSpot, Salesforce, Google Sheets, WhatsApp, or a custom database, everything integrates without disrupting your current setup.",
  },
  {
    id: "faq-2",
    question: "How long does it take to build and launch an automation?",
    answer:
      "Most workflow automations (lead routing, WhatsApp replies, or invoice parsing) go live in 3 to 5 business days. Full custom AI agents, Voice AI callers, and private RAG systems typically launch within 2 weeks.",
  },
  {
    id: "faq-3",
    question: "Is our business data kept private and secure?",
    answer:
      "Yes. Your data stays inside your own isolated cloud and vector database with AES-256 encryption. We configure zero-data-retention API settings so your records are never used to train external AI models.",
  },
  {
    id: "faq-4",
    question: "How natural do the AI Voice calling agents sound?",
    answer:
      "Our voice agents respond in under 350ms using streaming speech recognition and natural neural voices. They handle interruptions smoothly, book calendar slots live, and transfer calls to your team whenever needed.",
  },
  {
    id: "faq-5",
    question: "Are there any hidden monthly platform fees or token markups?",
    answer:
      "No. Cloud hosting and AI API usage are billed directly to your own AWS, OpenAI, or Twilio accounts. You pay zero agency markup on compute or usage.",
  },
  {
    id: "faq-6",
    question: "Do we get 100% ownership of the source code?",
    answer:
      "Completely. On delivery, we hand over the full Git repository, n8n/Make workflow files, prompts, and deployment docs directly to your team with zero vendor lock-in.",
  },
];

export default function FAQ() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 border-t border-slate-200/80 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                FAQ
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.01em] text-slate-900 sm:text-3xl leading-snug">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Quick, clear answers about timelines, data privacy, pricing, and code ownership.
              </p>

              <button
                type="button"
                onClick={() =>
                  openLeadModal({
                    title: "Ask a Solutions Architect",
                    source: "FAQ Side Link",
                    defaultNote: "I have a question about custom AI automation for my business.",
                  })
                }
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-brand-700 cursor-pointer"
              >
                <span>Still have a question? Talk to us</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Clean Minimal Hairline Accordion */}
          <div className="lg:col-span-8">
            <Accordion defaultValue="faq-1">
              {FAQS.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>
                    <h3 className="font-sans text-[15px] font-medium tracking-normal text-slate-900 transition-colors group-hover:text-primary sm:text-base">
                      {faq.question}
                    </h3>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
