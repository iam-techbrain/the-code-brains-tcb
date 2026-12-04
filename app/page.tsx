import EcosystemHeader from "@/components/EcosystemHeader";
import Hero from "@/components/Hero";
import AIAgentsListSection from "@/components/AIAgentsListSection";
import InteractiveAutomationStudio from "@/components/InteractiveAutomationStudio";
import RealProjectsRealResults from "@/components/RealProjectsRealResults";
import TechStackShowcase from "@/components/TechStackShowcase";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactBand from "@/components/ContactBand";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { getHomePageJsonLd } from "@/lib/jsonLd";

export const metadata = {
  title: "TCB — Custom AI Agents & Business Workflow Automation Studio",
  description:
    "We design and deploy custom AI agents, voice reception systems, WhatsApp & CRM automations, and private RAG knowledge vaults built directly on your cloud with 100% source code ownership.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
      <JsonLd data={getHomePageJsonLd()} />

      {/* 1. Clean Sticky Navigation */}
      <EcosystemHeader />

      {/* 2. Instant-Clarity Hero + Calm Live Automation Diagram */}
      <Hero />

      {/* 3. Core AI Services Catalog */}
      <AIAgentsListSection />

      {/* 4. Interactive Live Workflow Studio */}
      <InteractiveAutomationStudio />

      {/* 5. Case Studies & Real Results */}
      <RealProjectsRealResults />

      {/* 6. Integrations & Tech Stack Matrix */}
      <TechStackShowcase />

      {/* 7. 5-Step Delivery Process */}
      <HowItWorks />

      {/* 8. Authentic Client Outcomes & Reviews */}
      <Testimonials />

      {/* 9. Frequently Asked Questions */}
      <FAQ />

      {/* 10. Direct Consultation CTA & Airy Light Footer */}
      <ContactBand />
      <Footer />
    </main>
  );
}
