"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Copy,
  Check,
  Globe2,
} from "lucide-react";
import EcosystemHeader from "@/components/layout/EcosystemHeader";
import Footer from "@/components/layout/Footer";
import {
  useGlobalCountry,
  GLOBAL_COUNTRIES,
} from "@/components/providers/GlobalCountryContext";
import JsonLd from "@/components/shared/JsonLd";
import { getContactPageJsonLd } from "@/lib/jsonLd";
import { Button, buttonVariants } from "@/components/ui";

const TOPIC_OPTIONS = [
  "AI Agents",
  "Voice AI",
  "WhatsApp & CRM",
  "Workflow Automation",
  "Private RAG",
  "Custom Web App",
];

export default function ContactPage() {
  const { selectedCountry, setSelectedCountry } = useGlobalCountry();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([
    "AI Agents",
  ]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const toggleService = (svc: string) => {
    if (selectedServices.includes(svc)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== svc));
      }
    } else {
      setSelectedServices([...selectedServices, svc]);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("contact@thecodebrains.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Please enter your name and email address.");
      return;
    }

    setLoading(true);

    const fullPhone = formData.phone.trim()
      ? `${selectedCountry.dialCode} ${formData.phone.trim()}`
      : "";

    let pageUrl = "";
    let referrer = "Direct Visit";
    let utmDetails = "";
    let deviceType = "Desktop";

    if (typeof document !== "undefined") {
      pageUrl = globalThis.location.href;
      referrer = document.referrer || "Direct Visit";

      const params = new URLSearchParams(globalThis.location.search);
      const utmSource = params.get("utm_source");
      const utmMedium = params.get("utm_medium");
      const utmCampaign = params.get("utm_campaign");
      if (utmSource || utmCampaign) {
        utmDetails = `Source: ${utmSource || "N/A"} | Medium: ${utmMedium || "N/A"} | Campaign: ${utmCampaign || "N/A"}`;
      }

      if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
        deviceType = "Mobile Device";
      }
    }

    const noteWithServices = `Topics: ${selectedServices.join(", ")}\n\nNote: ${formData.message.trim() || "N/A"}`;

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: fullPhone,
          company: formData.company.trim() || "Website Inquiry",
          source: "Contact Page",
          plan: selectedServices.join(", "),
          country: `${selectedCountry.name} (${selectedCountry.dialCode})`,
          message: noteWithServices,
          pageUrl,
          pageTitle: "TCB — Contact Us",
          referrer,
          utm: utmDetails,
          device: deviceType,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (data.success) {
        setReferenceId(
          data.leadId ||
            data.contactId ||
            `TCB-${Math.floor(100000 + Math.random() * 900000)}`
        );
        setSubmitted(true);
      } else {
        alert(
          "Could not submit right now. Please email us directly at contact@thecodebrains.com"
        );
      }
    } catch (err) {
      console.error(err);
      alert(
        "Something went wrong. Please email us directly at contact@thecodebrains.com"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
      <JsonLd data={getContactPageJsonLd()} />
      <EcosystemHeader />

      {/* Calm, Airy 2-Column Contact Layout */}
      <section className="bg-slate-50/40 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left Column: Clean Editorial Intro & Direct Details (5 Cols) */}
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Contact
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold leading-[1.15] tracking-[-0.015em] text-slate-950 sm:text-4xl">
                Tell us what you&apos;d like to automate.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Share a quick note about your workflow or project. An engineer
                from our team replies within 24 hours — no sales fluff.
              </p>

              {/* Direct Email Copy Row */}
              <div className="mt-8 border-t border-slate-200/80 pt-6">
                <p className="text-xs font-medium text-slate-500">
                  Prefer direct email?
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5">
                  <a
                    href="mailto:contact@thecodebrains.com"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 hover:text-primary transition-colors truncate"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-primary" />
                    <span className="truncate">contact@thecodebrains.com</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Minimal Key Facts (No Heavy Boxes) */}
              <div className="mt-7 space-y-3.5 border-t border-slate-200/80 pt-6 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>
                    <strong className="font-medium text-slate-900">
                      24-hour response
                    </strong>{" "}
                    — direct reply from an AI solutions engineer.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>
                    <strong className="font-medium text-slate-900">
                      100% code ownership
                    </strong>{" "}
                    — NDA-ready, deployed on your own cloud.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Globe2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>
                    <strong className="font-medium text-slate-900">
                      Global remote delivery
                    </strong>{" "}
                    — working with teams across India, US, UAE, EU &amp; APAC.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Minimal Form Card (7 Cols) */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200/85 bg-white p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                    Received · {referenceId}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">
                    Thanks, {formData.name.split(" ")[0]}!
                  </h2>
                  <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
                    We&apos;ve received your message and will reply to{" "}
                    <span className="font-medium text-slate-900">
                      {formData.email}
                    </span>{" "}
                    within 24 hours.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/"
                      className={buttonVariants({ size: "default" })}
                    >
                      Back to Home
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Button
                      type="button"
                      variant="outline"
                      size="default"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          company: "",
                          message: "",
                        });
                      }}
                    >
                      Send another message
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Topic Pills */}
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      What can we help with?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TOPIC_OPTIONS.map((svc) => {
                        const isSelected = selectedServices.includes(svc);
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => toggleService(svc)}
                            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer border whitespace-nowrap ${
                              isSelected
                                ? "bg-primary text-white border-primary"
                                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
                            }`}
                          >
                            {svc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Full name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Work email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone & Company */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp{" "}
                        <span className="text-slate-400 font-normal">
                          (optional)
                        </span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          aria-label="Country dial code"
                          value={selectedCountry.code}
                          onChange={(e) => {
                            const found = GLOBAL_COUNTRIES.find(
                              (c) => c.code === e.target.value
                            );
                            if (found) setSelectedCountry(found);
                          }}
                          className="w-24 shrink-0 rounded-xl border border-slate-200 bg-slate-50/70 px-2 py-2.5 text-xs font-medium text-slate-800 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/15 cursor-pointer"
                        >
                          {GLOBAL_COUNTRIES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.flag} {c.dialCode}
                            </option>
                          ))}
                        </select>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder={
                            selectedCountry.samplePhone || "Phone number"
                          }
                          className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Company{" "}
                        <span className="text-slate-400 font-normal">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Company name"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Briefly describe your workflow, tools, or goal..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1">
                    <Button
                      type="submit"
                      disabled={loading}
                      size="lg"
                      className="w-full"
                    >
                      {loading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send inquiry</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                    <p className="mt-3 text-center text-xs text-slate-500">
                      NDA available on request · No spam, ever.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
