"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Sparkles } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Button, Badge, Separator, Sheet } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function EcosystemHeader() {
  const pathname = usePathname();
  const { openLeadModal } = useLeadModal();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { label: "Home", href: "/", sectionId: "home" },
    { label: "Projects", href: "/projects", sectionId: "projects" },
    { label: "Automations", href: "/#automations", sectionId: "automations" },
    { label: "Services", href: "/#services", sectionId: "services" },
    { label: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
    { label: "Blog", href: "/blog", sectionId: "blog" },
    { label: "FAQ", href: "/#faq", sectionId: "faq" },
    { label: "Contact", href: "/#contact", sectionId: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(globalThis.scrollY > 18);

      if (pathname === "/") {
        const sections = [
          "automations",
          "services",
          "how-it-works",
          "faq",
          "contact",
        ];
        let foundSec = "";

        for (const secId of sections) {
          const el = document.getElementById(secId);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 200 && rect.bottom >= 200) {
              foundSec = secId;
              break;
            }
          }
        }

        if (foundSec) {
          setActiveSection(foundSec);
        } else if (globalThis.scrollY < 200) {
          setActiveSection("");
        }
      }
    };

    handleScroll();
    globalThis.addEventListener("scroll", handleScroll, { passive: true });
    return () => globalThis.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isNavActive = (link: (typeof navLinks)[0]) => {
    if (link.href === "/blog") return pathname.startsWith("/blog");
    if (link.href === "/projects") return pathname.startsWith("/projects");
    if (link.sectionId === "contact") {
      if (pathname.startsWith("/contact")) return true;
      if (pathname === "/") return activeSection === "contact";
      return false;
    }
    if (link.href === "/") {
      return pathname === "/" && (!activeSection || activeSection === "home");
    }
    if (pathname === "/") return activeSection === link.sectionId;
    return pathname === link.href;
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "py-2.5 px-3 sm:px-6" : "py-3 px-3 sm:px-6 bg-transparent"
      )}
    >
      {/* Cluely-Inspired Floating Frosted Glass Navbar */}
      <div
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-4 sm:px-5 transition-all duration-300",
          scrolled
            ? "border-white/80 bg-white/85 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.16)] backdrop-blur-xl"
            : "border-white/70 bg-white/70 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.08)] backdrop-blur-lg"
        )}
      >
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <img
            src="/tcb-logo.png"
            alt="TCB Logo"
            style={{ height: "28px", width: "auto" }}
            className="h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="hidden font-display text-sm font-extrabold tracking-tight text-slate-950 sm:inline">
            The Code Brains
          </span>
        </Link>

        {/* Center Minimal Links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => {
            const active = isNavActive(link);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-all duration-150",
                  active
                    ? "bg-slate-950/6 text-slate-950 font-semibold"
                    : "text-slate-600 hover:bg-slate-950/5 hover:text-slate-950"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Obsidian Pill CTA */}
        <div className="hidden items-center gap-2 sm:flex shrink-0">
          <Button
            type="button"
            variant="default"
            size="pill"
            className="h-9 px-4 text-xs shadow-sm"
            onClick={() =>
              openLeadModal({
                title: "Schedule Architecture Consultation",
                source: "Header Primary Pill CTA",
                defaultNote:
                  "Requesting custom enterprise AI agent & workflow orchestration consultation.",
              })
            }
          >
            <span>Start Building</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            type="button"
            variant="default"
            size="sm"
            className="h-8 rounded-full px-3.5 text-[11px]"
            onClick={() =>
              openLeadModal({
                title: "Schedule Architecture Consultation",
                source: "Mobile Header Pill",
              })
            }
          >
            Consult
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full border-slate-200 bg-white/80"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* shadcn Slide-Over Mobile Sheet */}
      <Sheet open={isOpen} onOpenChange={setIsOpen} title="The Code Brains">
        <div className="mb-3">
          <Badge variant="subtle" className="w-full justify-center py-1.5 text-[11px]">
            <Sparkles className="h-3.5 w-3.5" />
            7+ Client Projects &bull; 11+ Automations
          </Badge>
        </div>
        <nav className="flex flex-col gap-1">
          {navLinks.map((link) => {
            const active = isNavActive(link);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-slate-950 text-white font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Separator className="my-4" />
        <Button
          type="button"
          variant="default"
          className="w-full rounded-full"
          onClick={() => {
            setIsOpen(false);
            openLeadModal({
              title: "Schedule Architecture Consultation",
              source: "Mobile Drawer CTA",
            });
          }}
        >
          <span>Schedule Consultation</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Sheet>
    </header>
  );
}
