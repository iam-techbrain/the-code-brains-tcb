"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Search,
  ArrowRight,
  Clock,
  BookOpen,
  X,
  PhoneCall,
  Bot,
  ShieldCheck,
  Workflow,
  TrendingUp,
} from "lucide-react";
import EcosystemHeader from "@/components/layout/EcosystemHeader";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/shared/JsonLd";
import { getBlogPageJsonLd } from "@/lib/jsonLd";
import { BLOG_POSTS, BLOG_CATEGORIES, type BlogPost } from "@/data/blogData";
import { Badge, Button, Separator } from "@/components/ui";
import { cn } from "@/lib/utils";

/* Crisp, light editorial cover illustration tailored to each post category */
function ArticleCover({
  category,
  featured = false,
}: {
  category: BlogPost["category"];
  featured?: boolean;
}) {
  const styles: Record<
    BlogPost["category"],
    {
      bg: string;
      accent: string;
      ring: string;
      icon: React.ComponentType<{ className?: string }>;
      label: string;
    }
  > = {
    "Voice AI": {
      bg: "from-blue-50 via-sky-50/70 to-white",
      accent: "text-blue-600",
      ring: "border-blue-200/80 bg-white",
      icon: PhoneCall,
      label: "Voice Telemetry",
    },
    "Multi-Agent": {
      bg: "from-indigo-50 via-slate-50 to-white",
      accent: "text-indigo-600",
      ring: "border-indigo-200/80 bg-white",
      icon: Bot,
      label: "State Machines",
    },
    "RAG & Security": {
      bg: "from-emerald-50/80 via-teal-50/40 to-white",
      accent: "text-emerald-600",
      ring: "border-emerald-200/80 bg-white",
      icon: ShieldCheck,
      label: "Private VPC RAG",
    },
    Workflows: {
      bg: "from-amber-50/70 via-orange-50/30 to-white",
      accent: "text-amber-600",
      ring: "border-amber-200/80 bg-white",
      icon: Workflow,
      label: "Orchestration",
    },
    "Enterprise Strategy": {
      bg: "from-slate-100/90 via-blue-50/40 to-white",
      accent: "text-slate-700",
      ring: "border-slate-200 bg-white",
      icon: TrendingUp,
      label: "ROI & Scale",
    },
  };

  const cfg = styles[category] ?? styles["Voice AI"];
  const Icon = cfg.icon;

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-gradient-to-br border-b border-slate-200/70",
        cfg.bg,
        featured ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r" : "aspect-[16/9]"
      )}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Soft geometric visual composition */}
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
        {category === "Voice AI" ? (
          <div className="flex items-center gap-2">
            {[24, 42, 68, 36, 82, 54, 92, 46, 72, 34, 58, 28].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-full bg-blue-500/75 transition-transform duration-300 group-hover:scale-y-110"
                style={{ height: `${featured ? h * 0.9 : h * 0.65}px` }}
              />
            ))}
          </div>
        ) : (
          <div className="relative flex items-center justify-center">
            <div className="absolute h-28 w-28 rounded-full border border-dashed border-slate-300/80" />
            <div className="absolute h-40 w-40 rounded-full border border-slate-200/70" />
            <div
              className={cn(
                "relative z-10 flex items-center justify-center rounded-2xl border shadow-sm transition-transform duration-300 group-hover:scale-105",
                cfg.ring,
                featured ? "h-16 w-16" : "h-14 w-14"
              )}
            >
              <Icon className={cn(cfg.accent, featured ? "h-7 w-7" : "h-6 w-6")} />
            </div>
          </div>
        )}

        {/* Quiet corner editorial caption */}
        <div className="absolute bottom-3.5 left-4 flex items-center gap-2">
          <span className="rounded-md border border-slate-200/90 bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 backdrop-blur-xs">
            {cfg.label}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BlogHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        q === "" ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.author.name.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const showFeatured = !searchQuery.trim() && selectedCategory === "All";
  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  const gridPosts = showFeatured
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
      <JsonLd data={getBlogPageJsonLd()} />

      <EcosystemHeader />

      {/* Clean Editorial Publication Masthead */}
      <section className="border-b border-slate-200/80 bg-white px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-10 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Insights &amp; Engineering Journal
          </p>
          <h1 className="mt-2.5 max-w-3xl font-display text-3xl font-bold tracking-[-0.015em] text-slate-950 sm:text-4xl lg:text-5xl leading-[1.15]">
            The Code Brains Blog
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Practical guides, latency benchmarks, and real architectures behind Voice AI, private RAG systems, and workflow automation.
          </p>

          {/* Horizontal Category Tabs + Minimal Search */}
          <div className="mt-8 flex flex-col gap-4 border-t border-slate-200/80 pt-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {BLOG_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "bg-slate-900 text-white font-semibold"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Body */}
      <section className="bg-[#FAFAFA] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Featured Lead Story (Clean Magazine 2-Column Card) */}
          {showFeatured && featuredPost && (
            <div className="mb-14">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Featured Story
                </span>
                <span className="text-xs text-slate-400">
                  {featuredPost.publishDate}
                </span>
              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:border-slate-300 hover:shadow-lift lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <ArticleCover category={featuredPost.category} featured />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500">
                      <Badge variant="subtle" className="text-[11px]">
                        {featuredPost.category}
                      </Badge>
                      <span>&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold leading-snug text-slate-950 transition-colors group-hover:text-primary sm:text-2xl lg:text-[1.75rem]">
                      {featuredPost.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-600 line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-8">
                    <Separator className="mb-5" />
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
                            featuredPost.author.avatarColor
                          )}
                        >
                          {featuredPost.author.avatarInitials}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-900">
                            {featuredPost.author.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {featuredPost.author.role}
                          </div>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <span>Read article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Latest Articles Section Header */}
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              {searchQuery.trim()
                ? `Results for "${searchQuery.trim()}"`
                : selectedCategory === "All"
                ? "Latest Articles"
                : `${selectedCategory}`}
            </h2>
            <span className="text-xs text-slate-500">
              {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {/* Empty State or 3-Column Editorial Article Grid */}
          {gridPosts.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                No matching articles
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Try another keyword like Voice AI, RAG, or n8n, or clear your current filter.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-5 rounded-lg"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset filters
              </Button>
            </div>
          ) : (
            <motion.div
              key={`${selectedCategory}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {gridPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lift"
                >
                  <Link href={`/blog/${post.slug}`} className="flex flex-1 flex-col">
                    <ArticleCover category={post.category} />

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                          <span className="font-semibold text-primary">
                            {post.category}
                          </span>
                          <span>
                            {post.publishDate} &middot; {post.readTime}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-base font-bold leading-snug text-slate-950 transition-colors group-hover:text-primary line-clamp-2 sm:text-[1.0625rem]">
                          {post.title}
                        </h3>

                        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 line-clamp-2 sm:text-[13px]">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-6">
                        <Separator className="mb-4" />
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div
                              className={cn(
                                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                                post.author.avatarColor
                              )}
                            >
                              {post.author.avatarInitials}
                            </div>
                            <span className="text-xs font-medium text-slate-700">
                              {post.author.name}
                            </span>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
