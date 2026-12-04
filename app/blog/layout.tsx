import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights — Voice AI, RAG & Workflow Automation",
  description:
    "Practical engineering guides, latency benchmarks, and real production architectures for Voice AI agents, private RAG vaults, and n8n/Make workflow automations by The Code Brains.",
  alternates: {
    canonical: "https://thecodebrains.com/blog",
  },
  openGraph: {
    type: "website",
    url: "https://thecodebrains.com/blog",
    title: "The Code Brains Blog — AI Agents & Workflow Engineering",
    description:
      "Deep dives on sub-350ms Voice AI, zero-hallucination private RAG, and multi-app n8n/Make automation architectures.",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
