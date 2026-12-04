"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cloud,
  Lock,
  Linkedin,
  Facebook,
  Youtube,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Mail,
  Sparkles,
} from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Card, Badge, Button, Separator } from "@/components/ui";

type FooterLink = {
  name: string;
  href: string;
  badge?: string;
  badgeVariant?: "dark" | "darkSuccess";
};

const FOOTER_COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "AI Agents",
    links: [
      { name: "Voice AI", href: "/#solutions-catalog" },
      { name: "Sales Agents", href: "/#solutions-catalog" },
      { name: "Support Bots", href: "/#solutions-catalog" },
      { name: "RAG Vaults", href: "/#features" },
      { name: "Custom Agents", href: "/#solutions-catalog" },
    ],
  },
  {
    heading: "Automations",
    links: [
      { name: "WhatsApp API", href: "/#solutions-catalog" },
      { name: "n8n & Make", href: "/#automations" },
      { name: "Zapier Flows", href: "/#solutions-catalog" },
      { name: "Sheets Sync", href: "/#solutions-catalog" },
      { name: "Invoice OCR", href: "/#features" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { name: "Projects", href: "/projects", badge: "LIVE", badgeVariant: "dark" },
      { name: "Blog", href: "/blog", badge: "NEW", badgeVariant: "dark" },
      { name: "Live Studio", href: "/#automations" },
      { name: "Roadmap", href: "/#how-it-works" },
      { name: "Reviews", href: "/#testimonials" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "About TCB", href: "/#features" },
      { name: "Contact", href: "/contact" },
      { name: "Careers", href: "/contact", badge: "HIRING", badgeVariant: "darkSuccess" },
      { name: "Partners", href: "mailto:contact@thecodebrains.com" },
      { name: "Sitemap", href: "/sitemap" },
    ],
  },
];

const LEGAL_LINKS = [
  { name: "Privacy", href: "/privacy" },
  { name: "Terms", href: "/terms" },
  { name: "Security", href: "/privacy#security" },
  { name: "Compliance", href: "/privacy#compliance" },
  { name: "XML Sitemap", href: "/sitemap.xml" },
];

const SOCIALS = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/145366833/",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61590711261508",
  },
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://www.youtube.com/@TheCodeBrainsHub",
  },
];

const GLOBAL_MARKETS = [
  { flag: "🇺🇸", code: "USA" },
  { flag: "🇨🇦", code: "Canada" },
  { flag: "🇦🇪", code: "UAE" },
  { flag: "🇸🇦", code: "KSA" },
  { flag: "🇪🇺", code: "Europe" },
  { flag: "🇦🇺", code: "Australia" },
  { flag: "🇿🇦", code: "S. Africa" },
  { flag: "🇮🇳", code: "India" },
];

export default function Footer() {
  const { openLeadModal } = useLeadModal();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-900 pt-16 pb-16 text-slate-300 sm:pt-20 lg:pb-12">
      {/* Subtle Top Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-full max-w-5xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* TIER 1: Newsletter & Direct Audit Strip */}
        <Card className="mb-14 overflow-hidden rounded-3xl border-white/10 bg-white/[0.03] p-6 backdrop-blur-md shadow-none sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Badge variant="dark" className="mb-3">
                <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
                <span>AI Playbooks &amp; Blueprints</span>
              </Badge>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Real AI architectures, delivered{" "}
                <span className="text-indigo-400">
                  straight to your inbox.
                </span>
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">
                7+ client projects. 11+ live automations. Subscribe for crisp teardowns of Voice AI, n8n, and private RAG systems.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  <span>Subscribed! Check your inbox for our next blueprint.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2.5 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your work email"
                      aria-label="Work email address"
                      className="h-11 w-full rounded-full border border-white/15 bg-white/[0.06] pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="pill"
                    className="h-11 shrink-0 px-6 shadow-glow"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              )}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span>Zero spam. Unsubscribe anytime.</span>
                <button
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      title: "Schedule Free Enterprise AI Audit",
                      source: "Footer Newsletter Quick Audit CTA",
                      defaultNote: "Requesting free AI audit and architecture consultation.",
                    })
                  }
                  className="font-semibold text-indigo-300 transition-colors hover:text-white cursor-pointer"
                >
                  Book a 1-on-1 AI audit &rarr;
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* TIER 2: Perfectly Aligned Single-Line 6-Column Footer Grid */}
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column (2 cols) */}
          <div className="lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="rounded-xl border border-white/15 bg-white p-2 shadow-sm transition-transform duration-200 group-hover:scale-105">
                <img
                  src="/tcb-logo.png"
                  alt="TCB Logo"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-extrabold tracking-tight text-white">
                  THE CODE BRAINS
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
                  AI Agents &amp; Automation Studio
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
              Custom Voice AI, WhatsApp CRM flows, n8n/Make pipelines, and private RAG vaults with 100% client code ownership.
            </p>

            <a
              href="mailto:contact@thecodebrains.com"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>contact@thecodebrains.com</span>
            </a>

            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-primary hover:bg-primary hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* 4 Single-Line Aligned Columns (Exact 5 Links Each) */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="lg:col-span-1">
              <h3 className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                {col.heading}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-slate-400 transition-colors hover:text-white"
                    >
                      <span>{link.name}</span>
                      {link.badge && (
                        <Badge
                          variant={link.badgeVariant ?? "dark"}
                          className="px-1.5 py-0 text-[9px] font-bold uppercase tracking-wider"
                        >
                          {link.badge}
                        </Badge>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* TIER 3: Compact Single-Row Trust & Global Strip */}
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="dark" className="whitespace-nowrap px-2.5 py-1 text-[11px] text-slate-200">
              <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
              <span>ABDM Compliant</span>
            </Badge>
            <Badge variant="dark" className="whitespace-nowrap px-2.5 py-1 text-[11px] text-slate-200">
              <Cloud className="h-3.5 w-3.5 text-indigo-400" />
              <span>AWS 99.95%</span>
            </Badge>
            <Badge variant="dark" className="whitespace-nowrap px-2.5 py-1 text-[11px] text-slate-200">
              <Lock className="h-3.5 w-3.5 text-indigo-400" />
              <span>SOC 2 Ready</span>
            </Badge>
            <Badge variant="darkSuccess" className="whitespace-nowrap px-2.5 py-1 text-[11px]">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Govt. Registered</span>
            </Badge>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
            <span className="mr-1 inline-flex shrink-0 items-center gap-1 font-semibold text-indigo-300">
              <Globe2 className="h-3.5 w-3.5" />
              <span>Global:</span>
            </span>
            {GLOBAL_MARKETS.map(({ flag, code }) => (
              <span
                key={code}
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-slate-300"
              >
                <span>{flag}</span>
                <span>{code}</span>
              </span>
            ))}
          </div>
        </div>

        {/* TIER 4: Tall Sculpted Editorial Monument Wordmark */}
        <div
          aria-hidden="true"
          className="relative pointer-events-none select-none overflow-hidden py-12 sm:py-16 lg:py-20 text-center"
        >
          <div className="pointer-events-none absolute inset-x-1/4 bottom-4 h-24 rounded-full bg-indigo-500/15 blur-3xl" />
          <span className="inline-block origin-center scale-y-[1.48] sm:scale-y-[1.6] font-display text-[clamp(2.5rem,9.2vw,8.4rem)] font-black leading-[0.82] tracking-[-0.045em] whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-white/30 via-indigo-200/16 to-white/[0.02]">
            THE CODE BRAINS
          </span>
        </div>

        <Separator className="bg-white/10" />

        {/* TIER 5: Clean Single-Line Legal & Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500 sm:justify-start">
            <span className="whitespace-nowrap">
              &copy; {new Date().getFullYear()} The Code Brains (TCB)
            </span>
            <span className="text-slate-700">&bull;</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>All Systems Operational</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs">
            {LEGAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="whitespace-nowrap text-slate-500 transition-colors hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
