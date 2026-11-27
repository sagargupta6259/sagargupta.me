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
  pink: {
    border: "hover:border-[#22D3EE]/50",
    badge: "border-[#22D3EE]/35 bg-[#22D3EE]/15 text-[#22D3EE]",
    glow: "from-[#22D3EE]/15",
  },
  rose: {
    border: "hover:border-[#5EEAD4]/50",
    badge: "border-[#5EEAD4]/35 bg-[#5EEAD4]/15 text-[#5EEAD4]",
    glow: "from-[#5EEAD4]/15",
  },
  fuchsia: {
    border: "hover:border-[#22D3EE]/50",
    badge: "border-[#22D3EE]/35 bg-[#22D3EE]/15 text-[#22D3EE]",
    glow: "from-[#22D3EE]/15",
  },
  blush: {
    border: "hover:border-[#5EEAD4]/50",
    badge: "border-[#5EEAD4]/35 bg-[#5EEAD4]/15 text-[#5EEAD4]",
    glow: "from-[#5EEAD4]/15",
  },
};

export function SkillsSection() {
  const { skills } = portfolioConfig;

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={skills.eyebrow}
          heading={skills.heading}
          subtitle={skills.subtitle}
        />

        <ScrollReveal className="mb-10">
          <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#22D3EE]/20 bg-[#0D2935]/80 px-4 py-2.5 text-xs text-[#E6FAFF]/80">
            <SlidersHorizontal
              className="h-3.5 w-3.5 text-[#22D3EE]"
              aria-hidden="true"
            />
            <span>{skills.editableNotice}</span>
          </div>
        </ScrollReveal>

        <div className="grid gap-7 md:grid-cols-2">
          {skills.categories.map((category, catIdx) => {
            const CatIcon = CATEGORY_ICON[category.id] ?? Code2;
            const style = ACCENT_STYLES[category.accent];

            return (
              <ScrollReveal key={category.id} delay={catIdx * 0.06}>
                <div
                  className={`glass-panel relative h-full overflow-hidden rounded-3xl p-7 transition-colors duration-300 ${style.border}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${style.glow} to-transparent opacity-60`}
                  />

                  <div className="relative mb-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#E6FAFF]">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#E6FAFF]/70">
                        {category.description}
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.badge}`}
                    >
                      <CatIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.18 }}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-[#22D3EE]/15 bg-[#071923]/85 px-4 py-3.5 transition-colors hover:border-[#5EEAD4]/45 hover:bg-[#0D2935]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <SkillGlyph iconKey={skill.iconKey} />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#E6FAFF]">
                              {skill.name}
                            </p>
                            {skill.proficiency ? (
                              <p className="truncate font-mono text-[11px] text-[#22D3EE]">
                                {skill.proficiency}
                              </p>
                            ) : (
                              skill.focus && (
                                <p className="truncate font-mono text-[11px] text-[#5EEAD4]/80">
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
