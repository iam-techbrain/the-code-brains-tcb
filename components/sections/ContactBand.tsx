"use client";

import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";
import { Card, Badge, buttonVariants } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function ContactBand() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl"
      >
        <Card className="grid items-stretch gap-0 overflow-hidden rounded-3xl border-border bg-card shadow-lift lg:grid-cols-2">
          <div className="flex flex-col justify-between px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
            <div>
              <Badge variant="subtle" className="mb-3">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>Contact &amp; Consult TCB Studio</span>
              </Badge>
              <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.35rem]">
                Ready to ship AI agents that{" "}
                <span className="text-primary">
                  run your work?
                </span>
              </h2>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Share your workflow and goals. We design custom agents and n8n/Make pipelines on your own cloud.
              </p>
              <ul className="mt-6 space-y-2.5 text-xs text-foreground sm:text-sm">
                {[
                  "Discovery call in 24 hours",
                  "Scoped proposal with timeline & stack",
                  "Production-ready agents, not slideware",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 font-semibold">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-accent text-primary">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:contact@thecodebrains.com"
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "shadow-soft")}
              >
                <Mail className="h-4 w-4" />
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#ai-agents-catalog"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                Explore AI Agents
              </a>
            </div>
          </div>

          <div className="relative hidden h-full min-h-[340px] border-l border-border bg-muted lg:block">
            <img
              src="/images/hero/tcb-hero-ai-studio.png"
              alt="TCB AI studio visual"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </Card>
      </motion.div>
    </section>
  );
}
