import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Case Studies — Custom AI Agents & Web Applications",
  description:
    "Explore live production AI agents, Voice AI telephony systems, n8n/Make workflow automations, and full-stack Next.js web applications delivered by The Code Brains with 100% client code ownership.",
  alternates: {
    canonical: "https://thecodebrains.com/projects",
  },
  openGraph: {
    type: "website",
    url: "https://thecodebrains.com/projects",
    title: "The Code Brains Projects — Custom AI Agents & Automation Case Studies",
    description:
      "7+ delivered client projects and 11+ live automation setups across Voice AI, WhatsApp CRM, document OCR, and private RAG.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
