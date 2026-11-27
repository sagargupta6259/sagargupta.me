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
  "Internship",
  "Education",
  "Experience",
  "Achievement",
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
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={experience.eyebrow}
          heading={experience.heading}
          subtitle={experience.subtitle}
        />

        {/* Filter Chips */}
        <ScrollReveal className="mb-12">
          <div className="flex flex-wrap gap-2.5">
            {TIMELINE_FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 sm:text-sm ${
                    active
                      ? "border-pink-300/55 bg-pink-300/20 text-pink-100"
                      : "border-pink-200/15 bg-pink-200/[0.04] text-pink-100/65 hover:border-pink-300/35 hover:text-white"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-pink-300/65 via-rose-300/45 to-transparent sm:left-[19px]"
          />

          <div className="space-y-7">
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
                      className="absolute top-7 -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-pink-300/60 bg-[#140b18] text-pink-200 shadow-[0_0_16px_rgba(249,168,212,0.4)] sm:-left-12 sm:h-10 sm:w-10"
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>

                    <div className="glass-panel glass-panel-hover rounded-3xl p-7">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-pink-300/30 bg-pink-300/15 px-3 py-0.5 font-mono text-xs text-pink-200">
                            {item.category}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-pink-200/75">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar
                              className="h-3.5 w-3.5 text-pink-300"
                              aria-hidden="true"
                            />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="h-3.5 w-3.5 text-rose-300"
                              aria-hidden="true"
                            />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-pink-200">
                        {item.organization}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-pink-100/75">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-pink-200/12 bg-pink-200/[0.05] px-2.5 py-1 font-mono text-[11px] text-pink-100/85"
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
