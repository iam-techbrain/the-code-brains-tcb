"use client";

import { motion } from "motion/react";
import { ArrowRight, Workflow, PhoneCall, CheckCircle2, Zap } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Card, CardContent, CardFooter, CardHeader, Badge, Button, Separator } from "@/components/ui";

export default function TwoColumnSpotlight() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="automations"
      className="relative scroll-mt-24 border-b border-border bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div id="orchestration-portfolio" className="absolute -top-24" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-12 max-w-3xl"
        >
          <Badge variant="subtle" className="mb-3 uppercase tracking-wider text-[11px]">
            <Zap className="h-3.5 w-3.5 text-primary" />
            <span>Enterprise Automations &amp; Orchestration</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.5rem] leading-tight">
            Enterprise automations built for{" "}
            <span className="text-primary">
              zero friction.
            </span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base leading-relaxed">
            Eliminate manual silos with custom agents engineered directly for your infrastructure.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Card 1: Workflow Automation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Card className="group flex h-full flex-col justify-between rounded-3xl border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift">
              <div>
                <CardHeader className="p-7 pb-0 sm:p-9 sm:pb-0">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-200/80 bg-accent text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Workflow className="h-6 w-6" />
                    </span>
                    <Badge variant="subtle" className="uppercase tracking-wider text-[10px]">
                      Workflow Automation
                    </Badge>
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl transition-colors group-hover:text-primary">
                    End-to-End Multi-App Automation
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Unify CRMs, databases, and Sheets into autonomous 24/7 workflows with zero manual entry.
                  </p>
                </CardHeader>

                <CardContent className="p-7 sm:p-9">
                  <div className="rounded-2xl border border-border bg-muted/50 p-4 text-xs font-mono">
                    <div className="mb-2.5 flex items-center justify-between text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1.5 font-bold text-emerald-700">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        LIVE PIPELINE SYNC
                      </span>
                      <span className="font-semibold">99.98% SLA</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 overflow-x-auto py-1 text-[11px]">
                      <span className="rounded-md border border-border bg-background px-2.5 py-1 font-bold text-foreground shadow-2xs">
                        HubSpot
                      </span>
                      <span className="font-bold text-primary">⟷</span>
                      <span className="rounded-md border border-brand-200 bg-accent px-2.5 py-1 font-bold text-primary shadow-2xs">
                        n8n Bus
                      </span>
                      <span className="font-bold text-primary">⟷</span>
                      <span className="rounded-md border border-border bg-background px-2.5 py-1 font-bold text-foreground shadow-2xs">
                        PostgreSQL
                      </span>
                      <span className="font-bold text-primary">⟷</span>
                      <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700 shadow-2xs">
                        AWS Lambda
                      </span>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    {[
                      "Multi-branch Zapier, Make & n8n edge-case logic",
                      "Live Google Sheets & CRM sales analytics sync",
                      "Automated WhatsApp Business lead routing",
                      "Direct cloud deploy with 100% code ownership",
                    ].map((point) => (
                      <div key={point} className="flex items-start gap-2.5 text-xs font-medium text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="border-t border-border p-7 sm:px-9">
                <Button
                  type="button"
                  size="pill"
                  onClick={() =>
                    openLeadModal({
                      title: "Workflow & Multi-App Automation",
                      source: "Card Spotlight - Workflow Automation",
                      planName: "End-to-End Workflow & Multi-App Automation",
                      defaultNote:
                        "Inquiring about automated workflows connecting our CRMs, databases, and apps.",
                    })
                  }
                >
                  <span>Explore Workflow Automation</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          {/* Card 2: Voice AI Telephony (Clean Light Professional Contrast Card) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          >
            <Card className="group flex h-full flex-col justify-between rounded-3xl border-indigo-200/80 bg-gradient-to-b from-indigo-50/45 via-white to-white text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
              <div>
                <CardHeader className="p-7 pb-0 sm:p-9 sm:pb-0">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-200/80 bg-accent text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <PhoneCall className="h-6 w-6" />
                    </span>
                    <Badge variant="subtle" className="uppercase tracking-wider text-[10px]">
                      Conversational AI
                    </Badge>
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl transition-colors group-hover:text-primary">
                    Autonomous Conversational Voice AI
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Low-latency voice agents that answer calls, qualify leads, and update your CRM live.
                  </p>
                </CardHeader>

                <CardContent className="p-7 sm:p-9">
                  <div className="flex items-center justify-between rounded-2xl border border-border bg-muted/50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-6 items-end gap-1 px-1">
                        <span className="w-1 rounded-full bg-primary wave-bar-1" />
                        <span className="w-1 rounded-full bg-primary wave-bar-2" />
                        <span className="w-1 rounded-full bg-primary wave-bar-3" />
                        <span className="w-1 rounded-full bg-primary wave-bar-4" />
                        <span className="w-1 rounded-full bg-primary wave-bar-5" />
                        <span className="w-1 rounded-full bg-primary wave-bar-6" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                          STREAMING SYNTHESIS
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-foreground">
                          <span>ElevenLabs Turbo + Deepgram</span>
                          <Badge variant="success" className="px-1.5 py-0 text-[9px] font-mono">
                            284ms
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Badge variant="subtle" className="font-mono text-[10px]">
                      ● LIVE SIP
                    </Badge>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    {[
                      "Sub-350ms conversational voice turnaround",
                      "ElevenLabs, Deepgram & Twilio SIP trunking",
                      "Live calendar booking & warm human transfer",
                      "Instant post-call transcripts & CRM updates",
                    ].map((point) => (
                      <div key={point} className="flex items-start gap-2.5 text-xs font-medium text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="border-t border-border p-7 sm:px-9">
                <Button
                  type="button"
                  size="pill"
                  variant="outline"
                  onClick={() =>
                    openLeadModal({
                      title: "Voice Calling Telephony Architecture",
                      source: "Card Spotlight - Voice Telephony",
                      planName: "Autonomous Conversational Telephony",
                      defaultNote:
                        "Inquiring about low-latency voice agent telephony deployment.",
                    })
                  }
                >
                  <span>Explore Telephony Architecture</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
