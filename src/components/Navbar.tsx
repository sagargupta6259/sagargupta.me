"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Terminal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioConfig } from "@/data/portfolio";

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioConfig.navigation.map((item) =>
      item.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = portfolioConfig.navigation.filter(
    (item) => item.href !== "#contact"
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#22D3EE]/15 bg-[#071923]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 rounded-xl py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#0D2935] text-[#22D3EE] shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-[#E6FAFF] sm:text-base">
            {portfolioConfig.profile.name.split(" ")[0]}
            <span className="text-[#22D3EE]">.dev</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-[#22D3EE]/20 bg-[#0D2935]/70 p-1 md:flex">
          {navLinks.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  isActive
                    ? "text-[#E6FAFF]"
                    : "text-[#E6FAFF]/65 hover:text-[#E6FAFF]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/15"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Highlighted Contact CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#5EEAD4] px-4 py-2 text-sm font-semibold text-[#071923] shadow-[0_0_24px_rgba(34,211,238,0.28)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(94,234,212,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] md:inline-flex"
          >
            Contact
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/25 bg-[#0D2935] text-[#E6FAFF] transition-colors hover:border-[#22D3EE]/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-b border-[#22D3EE]/20 bg-[#071923]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1.5 px-4 py-4">
              {portfolioConfig.navigation.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                const isContact = item.href === "#contact";

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isContact
                        ? "mt-2 bg-gradient-to-r from-[#22D3EE] to-[#5EEAD4] font-semibold text-[#071923]"
                        : isActive
                          ? "border border-[#22D3EE]/35 bg-[#0D2935] text-[#E6FAFF]"
                          : "text-[#E6FAFF]/75 hover:bg-[#0D2935]/60 hover:text-[#E6FAFF]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isContact && (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
