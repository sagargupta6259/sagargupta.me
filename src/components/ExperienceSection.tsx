"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Calendar,
  Code2,
  GitPullRequest,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioConfig, type TimelineCategory } from "@/data/portfolio";

type FilterOption = "All" | TimelineCategory;

const TIMELINE_FILTERS: FilterOption[] = [
  "All",
  "Education",
  "Experience",
  "Internship",
  "Open Source",
  "Certification",
];

function getCategoryIcon(category: TimelineCategory) {
  switch (category) {
    case "Education":
      return GraduationCap;
    case "Experience":
    case "Internship":
      return Briefcase;
    case "Open Source":
      return GitPullRequest;
    case "Certification":
    case "Achievement":
      return Award;
    default:
      return Code2;
  }
}

export function ExperienceSection() {
  const { experience } = portfolioConfig;
  const [filter, setFilter] = useState<FilterOption>("All");

  const items =
    filter === "All"
      ? experience.items
      : experience.items.filter((item) => item.category === filter);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={experience.eyebrow}
          heading={experience.heading}
          subtitle={experience.subtitle}
        />

        {/* Filter Chips */}
        <ScrollReveal className="mb-10">
          <div className="flex flex-wrap gap-2">
            {TIMELINE_FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm ${
                    active
                      ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-cyan-400/60 via-indigo-400/40 to-transparent sm:left-[19px]"
          />

          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => {
                const Icon = getCategoryIcon(item.category);
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, delay: idx * 0.04 }}
                    className="relative"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/50 bg-[#070a10] text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.35)] sm:-left-10 sm:h-10 sm:w-10"
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>

                    <div className="glass-panel glass-panel-hover rounded-3xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-0.5 font-mono text-xs text-cyan-300">
                            {item.category}
                          </span>
                          {item.isPlaceholder && (
                            <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-200">
                              Editable Placeholder
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar
                              className="h-3.5 w-3.5 text-cyan-400"
                              aria-hidden="true"
                            />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="h-3.5 w-3.5 text-indigo-400"
                              aria-hidden="true"
                            />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-indigo-300">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
