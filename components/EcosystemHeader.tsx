"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { Button, Separator, Sheet } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function EcosystemHeader() {
  const pathname = usePathname();
  const { openLeadModal } = useLeadModal();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { label: "Services", href: "/#services", sectionId: "services" },
    { label: "Live Demo", href: "/#automations", sectionId: "automations" },
    { label: "Projects", href: "/projects", sectionId: "projects" },
    { label: "Tech Stack", href: "/#integrations", sectionId: "integrations" },
    { label: "Process", href: "/#how-it-works", sectionId: "how-it-works" },
    { label: "Blog", href: "/blog", sectionId: "blog" },
    { label: "FAQ", href: "/#faq", sectionId: "faq" },
    { label: "Contact", href: "/contact", sectionId: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (pathname !== "/") return;
      const sections = [
        "services",
        "automations",
        "integrations",
        "how-it-works",
        "faq",
      ];
      let foundSec = "";
      for (const secId of sections) {
        const el = document.getElementById(secId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            foundSec = secId;
            break;
          }
        }
      }
      setActiveSection(foundSec);
    };

    handleScroll();
    globalThis.addEventListener("scroll", handleScroll, { passive: true });
    return () => globalThis.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isNavActive = (link: (typeof navLinks)[0]) => {
    if (link.href === "/blog") return pathname.startsWith("/blog");
    if (link.href === "/projects") return pathname.startsWith("/projects");
    if (link.href === "/contact") return pathname.startsWith("/contact");
    if (pathname === "/") return activeSection === link.sectionId;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Clean Brand Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/tcb-logo.png"
            alt="TCB Logo"
            style={{ height: "28px", width: "auto" }}
            className="h-7 w-auto object-contain"
          />
          <span className="font-display text-sm font-bold tracking-tight text-slate-900">
            The Code Brains
          </span>
        </Link>

        {/* Clean Center Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isNavActive(link);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors",
                  active
                    ? "bg-slate-100 text-slate-950 font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Single Clean Primary Action */}
        <div className="hidden items-center sm:flex shrink-0">
          <Button
            type="button"
            size="sm"
            className="h-9 rounded-lg px-4 text-xs font-semibold shadow-none"
            onClick={() =>
              openLeadModal({
                title: "Book a Free AI Consultation",
                source: "Header Primary CTA",
                defaultNote:
                  "Requesting custom AI agent & workflow automation consultation.",
              })
            }
          >
            <span>Book Free Audit</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            type="button"
            size="sm"
            className="h-8 rounded-lg px-3 text-xs shadow-none"
            onClick={() =>
              openLeadModal({
                title: "Book a Free AI Consultation",
                source: "Mobile Header CTA",
              })
            }
          >
            Consult
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-lg border-slate-200"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      <Sheet open={isOpen} onOpenChange={setIsOpen} title="The Code Brains">
        <nav className="flex flex-col gap-1">
          {navLinks.map((link) => {
            const active = isNavActive(link);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-slate-100 text-slate-950 font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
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
          className="w-full rounded-lg shadow-none"
          onClick={() => {
            setIsOpen(false);
            openLeadModal({
              title: "Book a Free AI Consultation",
              source: "Mobile Drawer CTA",
            });
          }}
        >
          <span>Book Free Audit</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Sheet>
    </header>
  );
}
