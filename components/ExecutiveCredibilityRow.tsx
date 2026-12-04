"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Quote, ShieldCheck, Sparkles, Cpu, Zap } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Card, CardContent, Badge, Button, Separator } from "@/components/ui";

export default function ExecutiveCredibilityRow() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="proven-impact"
      className="border-b border-border bg-muted/35 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <Badge variant="subtle" className="mb-3">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>Proven Enterprise Agility</span>
            </Badge>

            <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-foreground sm:text-3xl lg:text-[2.45rem] leading-tight">
              How modern teams scale agility with{" "}
              <span className="text-primary">TCB Agents</span>
            </h2>

            <div className="mt-4 space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Businesses deploy our voice agents, WhatsApp workflows, and Make/n8n pipelines to remove repetitive bottlenecks fast.
              </p>

              <Card className="rounded-2xl border-border bg-card shadow-card hover:border-brand-300 transition-colors">
                <CardContent className="p-6">
                  <Quote className="mb-2 h-5 w-5 text-primary/40" />
                  <p className="text-sm sm:text-base font-medium leading-relaxed text-foreground">
                    &ldquo;TCB automated our phone qualification, WhatsApp dispatch, and Sheets sales tracking — saving 30+ hours every week.&rdquo;
                  </p>
                  <Separator className="my-4" />
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-foreground">Operations Director</span>
                    <Badge variant="subtle" className="text-[10px]">
                      Verified Client Partner
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-7">
              <Button
                type="button"
                size="pill"
                onClick={() =>
                  openLeadModal({
                    title: "Explore Enterprise Case Studies",
                    source: "Executive Credibility Spotlight CTA",
                    defaultNote: "Requesting detailed ROI blueprints and relevant case studies.",
                  })
                }
              >
                <span>Read Case Studies</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Command Console Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <Card className="rounded-3xl border-border bg-card p-5 sm:p-7 shadow-lift">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-xs font-mono font-bold text-foreground">
                    Holographic AI Command Console
                  </span>
                </div>
                <Badge variant="success" className="px-2.5 py-0.5 text-[10px] font-mono">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live Supervisory Mesh
                </Badge>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-border bg-slate-950 flex items-center justify-center aspect-[16/10] max-h-[300px] sm:max-h-[340px] group">
                <Image
                  src="/A%20Man%20with%20VR%20headset%20touches%20a%20holographic%20screen.gif"
                  alt="A Man with VR headset touches a holographic screen"
                  width={480}
                  height={298}
                  unoptimized
                  priority
                  className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />

                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-3 right-3"
                >
                  <Badge variant="dark" className="font-mono text-[10px] bg-slate-950/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    Sub-350ms Neural Sync
                  </Badge>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-slate-950/80 p-2.5 text-left text-white backdrop-blur-md shadow-lg"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-indigo-400/50 bg-indigo-500/30">
                    <Cpu className="h-4 w-4 text-indigo-200" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-white leading-tight">
                      Human-in-the-Loop
                    </div>
                    <div className="text-[9px] font-mono text-indigo-300">
                      Autonomous Swarm Oversight
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Delivery Architects &amp; Engineering Leads
                  </span>
                  <Badge variant="success" className="px-2 py-0.5 text-[10px]">
                    <ShieldCheck className="h-3 w-3" />
                    Verified Architects
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { name: "Dr. Marcus Vance", role: "Principal AI", exp: "12+ Yrs LLMs" },
                    { name: "Afzal & Team", role: "Solutions Lead", exp: "Cloud & Ops" },
                    { name: "David Sterling", role: "Voice Telephony", exp: "SIP Trunking" },
                  ].map((lead) => (
                    <div
                      key={lead.name}
                      className="flex items-center justify-between rounded-xl border border-border bg-muted/50 p-2.5 sm:flex-col sm:text-center"
                    >
                      <div className="text-left sm:text-center">
                        <div className="text-xs font-bold text-foreground">{lead.name}</div>
                        <div className="text-[10px] font-semibold text-primary">{lead.role}</div>
                      </div>
                      <div className="text-[10px] font-mono text-muted-foreground sm:mt-0.5">
                        {lead.exp}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3.5 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Zap className="h-3.5 w-3.5 text-primary" />
                    <span>Direct architect access on every build</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-foreground">
                    100% Code Ownership
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
