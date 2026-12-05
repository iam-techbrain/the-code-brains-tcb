"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ShieldCheck, ArrowRight, Zap } from "lucide-react";
import { useLeadModal } from "@/components/providers/LeadModalContext";
import { Badge, Button, Card } from "@/components/ui";

function BrandLogo({ id, className = "h-5 w-5" }: { id: string; className?: string }) {
  switch (id) {
    case "flask":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0f172a" strokeWidth="2">
          <path d="M9 3h6M10 3v5l-4 8a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-4-8V3" />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#ea4b71">
          <circle cx="6" cy="12" r="3.5" />
          <circle cx="18" cy="7" r="2.75" />
          <circle cx="18" cy="17" r="2.75" />
          <path d="M9.5 12h4.5M9.5 12l5.5-4M9.5 12l5.5 4" stroke="#ea4b71" strokeWidth="2" />
        </svg>
      );
    case "make":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#6d28d9">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "zapier":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#ff4f00">
          <circle cx="12" cy="12" r="9.5" />
          <path
            d="M12 6.5v11M6.5 12h11M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#25d366">
          <circle cx="12" cy="12" r="9.5" />
          <path
            d="M8.5 11.5c.45 1.35 1.8 2.7 3.15 3.15l1.35-1.35c.27-.27.72-.36 1.08-.18 1.08.45 2.25.45 3.42.27.45-.09.9.27.9.72v2.25c0 .54-.45.9-.99.9-5.85 0-10.62-4.77-10.62-10.62 0-.54.36-.99.9-.99h2.25c.45 0 .81.45.72.9-.18 1.17-.18 2.34.27 3.42.18.36.09.81-.18 1.08L8.5 11.5z"
            fill="#ffffff"
          />
        </svg>
      );
    case "sheets":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#0f9d58">
          <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#0f9d58" />
          <path d="M8 8.5h8M8 12h8M8 15.5h8M12 8.5v7" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return <Zap className={className} />;
  }
}

type TechItem =
  | { type: "image"; name: string; imageSrc: string }
  | { type: "vector"; name: string; logoId: string };

type TechRow = {
  category: string;
  items: TechItem[];
};

const TECH_STACK_ROWS: TechRow[] = [
  {
    category: "LLM & Model Providers",
    items: [
      { type: "image", name: "Gemini", imageSrc: "/images/logos/gemini.png" },
      { type: "image", name: "OpenAI", imageSrc: "/images/logos/openai.png" },
      { type: "image", name: "ChatGPT", imageSrc: "/images/logos/chatgpt.png" },
      { type: "image", name: "Amazon Bedrock", imageSrc: "/images/logos/bedrock.png" },
      { type: "image", name: "Perplexity", imageSrc: "/images/logos/perplexity.png" },
    ],
  },
  {
    category: "Languages & Frameworks",
    items: [
      { type: "image", name: "Python", imageSrc: "/images/logos/python.png" },
      { type: "image", name: "PyTorch", imageSrc: "/images/logos/pytorch.png" },
      { type: "image", name: "Django", imageSrc: "/images/logos/django.png" },
      { type: "vector", name: "Flask", logoId: "flask" },
      { type: "image", name: "React", imageSrc: "/images/logos/react.png" },
    ],
  },
  {
    category: "AI & RAG Frameworks",
    items: [
      { type: "image", name: "LangChain", imageSrc: "/images/logos/langchain.png" },
      { type: "image", name: "LlamaIndex", imageSrc: "/images/logos/llamaindex.png" },
      { type: "image", name: "Haystack", imageSrc: "/images/logos/haystack.png" },
      { type: "image", name: "Embedchain", imageSrc: "/images/logos/embedchain.png" },
      { type: "image", name: "Unstructured", imageSrc: "/images/logos/unstructured.png" },
    ],
  },
  {
    category: "Vector Databases",
    items: [
      { type: "image", name: "Pinecone", imageSrc: "/images/logos/pinecone.png" },
      { type: "image", name: "Qdrant", imageSrc: "/images/logos/qdrant.png" },
      { type: "image", name: "Chroma", imageSrc: "/images/logos/chroma.png" },
      { type: "image", name: "Weaviate", imageSrc: "/images/logos/weaviate.png" },
      { type: "image", name: "MongoDB", imageSrc: "/images/logos/mongodb.png" },
    ],
  },
  {
    category: "Workflow Automation",
    items: [
      { type: "vector", name: "Make", logoId: "make" },
      { type: "vector", name: "Zapier", logoId: "zapier" },
      { type: "vector", name: "n8n", logoId: "n8n" },
      { type: "vector", name: "WhatsApp API", logoId: "whatsapp" },
      { type: "vector", name: "Google Sheets", logoId: "sheets" },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      { type: "image", name: "AWS", imageSrc: "/images/logos/aws.png" },
      { type: "image", name: "Docker", imageSrc: "/images/logos/docker.png" },
      { type: "image", name: "Google Cloud", imageSrc: "/images/logos/gcp.png" },
      { type: "image", name: "Azure", imageSrc: "/images/logos/azure.png" },
      { type: "image", name: "Kubernetes", imageSrc: "/images/logos/kubernetes.png" },
    ],
  },
];

export default function TechStackShowcase() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="integrations"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div id="tech-stack" className="absolute -top-24" />
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Strict h2 + muted p */}
        <div className="mb-12 max-w-3xl">
          <Badge variant="subtle" className="mb-3 uppercase tracking-wider text-[11px]">
            <Zap className="h-3.5 w-3.5 text-primary" />
            <span>Integrations &amp; Tech Stack</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.5rem]">
            Production AI &amp;{" "}
            <span className="text-primary">
              Integration Stack
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every automation is engineered on proven models, vector databases, and cloud tools running inside your own accounts.
          </p>
        </div>

        {/* Uniform Animated 5-Column Matrix Card */}
        <Card className="overflow-hidden rounded-3xl border-border bg-card shadow-card">
          <div className="divide-y divide-border">
            {TECH_STACK_ROWS.map((row, rIdx) => (
              <motion.div
                key={row.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: rIdx * 0.05, ease: "easeOut" }}
                className="flex flex-col items-stretch lg:flex-row"
              >
                {/* Left Category Cell (Uniform Width & h3 Heading) */}
                <div className="flex w-full shrink-0 items-center border-b border-border bg-muted/50 px-6 py-4 lg:w-64 lg:border-b-0 lg:border-r">
                  <h3 className="text-sm font-bold tracking-tight text-foreground">
                    {row.category}
                  </h3>
                </div>

                {/* Right Uniform 5-Column Logo Tile Grid */}
                <div className="grid flex-1 grid-cols-2 gap-3 bg-card p-4 sm:grid-cols-3 md:grid-cols-5 sm:p-5">
                  {row.items.map((item, tIdx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: rIdx * 0.04 + tIdx * 0.04,
                        ease: "easeOut",
                      }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      title={item.name}
                      className="group relative flex h-14 items-center justify-center rounded-xl border border-border/80 bg-muted/25 px-3 transition-all duration-200 hover:border-brand-300 hover:bg-background hover:shadow-md"
                    >
                      {item.type === "image" ? (
                        <div className="relative flex h-7 w-28 items-center justify-center">
                          <Image
                            src={item.imageSrc}
                            alt={item.name}
                            width={112}
                            height={28}
                            className="max-h-6 w-auto max-w-[104px] object-contain opacity-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2">
                          <BrandLogo id={item.logoId} className="h-5 w-5 shrink-0" />
                          <span className="truncate text-xs font-semibold text-foreground">
                            {item.name}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Bottom Guarantee Callout: Strict h3 + p */}
        <Card className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border-border bg-muted/40 p-6 sm:flex-row">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground sm:text-base">
                100% Client-Owned API Accounts &amp; Private Cloud
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                Your OpenAI, AWS, Twilio, and n8n instances run directly inside your own infrastructure.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="default"
            size="pill"
            className="shrink-0"
            onClick={() =>
              openLeadModal({
                title: "Custom Tech Stack Architecture Review",
                source: "Tech Stack Table Banner",
                defaultNote: "Inquiring about tech stack integrations with our existing systems.",
              })
            }
          >
            <span>Discuss Architecture</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Card>
      </div>
    </section>
  );
}
