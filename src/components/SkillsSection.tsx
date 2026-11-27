"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Layers, Server, SlidersHorizontal, Wrench } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillGlyph } from "@/components/ui/TechIcon";
import { portfolioConfig, type SkillCategory } from "@/data/portfolio";

const CATEGORY_ICON: Record<string, typeof Code2> = {
  languages: Cpu,
  frontend: Layers,
  backend: Server,
  tools: Wrench,
};

const ACCENT_STYLES: Record<
  SkillCategory["accent"],
  { border: string; badge: string; glow: string }
> = {
  cyan: {
    border: "hover:border-cyan-400/35",
    badge: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
    glow: "from-cyan-500/10",
  },
  indigo: {
    border: "hover:border-indigo-400/35",
    badge: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300",
    glow: "from-indigo-500/10",
  },
  emerald: {
    border: "hover:border-emerald-400/35",
    badge: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    glow: "from-emerald-500/10",
  },
  violet: {
    border: "hover:border-violet-400/35",
    badge: "border-violet-400/25 bg-violet-400/10 text-violet-300",
    glow: "from-violet-500/10",
  },
};

export function SkillsSection() {
  const { skills } = portfolioConfig;

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={skills.eyebrow}
          heading={skills.heading}
          subtitle={skills.subtitle}
        />

        <ScrollReveal className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300">
            <SlidersHorizontal
              className="h-3.5 w-3.5 text-cyan-400"
              aria-hidden="true"
            />
            <span>{skills.editableNotice}</span>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {skills.categories.map((category, catIdx) => {
            const CatIcon = CATEGORY_ICON[category.id] ?? Code2;
            const style = ACCENT_STYLES[category.accent];

            return (
              <ScrollReveal key={category.id} delay={catIdx * 0.06}>
                <div
                  className={`glass-panel relative h-full overflow-hidden rounded-3xl p-6 transition-colors duration-300 ${style.border}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${style.glow} to-transparent opacity-60`}
                  />

                  <div className="relative mb-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {category.description}
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.badge}`}
                    >
                      <CatIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.18 }}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#080b12]/90 px-3.5 py-3 transition-colors hover:border-white/20 hover:bg-[#0d121d]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <SkillGlyph iconKey={skill.iconKey} />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-100">
                              {skill.name}
                            </p>
                            {skill.proficiency ? (
                              <p className="truncate font-mono text-[11px] text-cyan-300">
                                {skill.proficiency}
                              </p>
                            ) : (
                              skill.focus && (
                                <p className="truncate font-mono text-[11px] text-slate-400">
                                  {skill.focus}
                                </p>
                              )
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
