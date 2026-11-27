import {
  ArrowUpRight,
  Award,
  Code2,
  GitPullRequest,
  Medal,
  Trophy,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioConfig, type AchievementItem } from "@/data/portfolio";

function getAchievementIcon(category: AchievementItem["category"]) {
  switch (category) {
    case "Coding Profile":
      return Code2;
    case "Programming Contest":
      return Trophy;
    case "Hackathon":
      return Medal;
    case "Certification":
      return Award;
    case "Open Source":
      return GitPullRequest;
  }
}

export function AchievementsSection() {
  const { achievements } = portfolioConfig;

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={achievements.eyebrow}
          heading={achievements.heading}
          subtitle={achievements.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievements.items.map((item, idx) => {
            const Icon = getAchievementIcon(item.category);
            return (
              <ScrollReveal key={item.id} delay={idx * 0.05}>
                <article className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                          item.isPlaceholder
                            ? "border-amber-400/25 bg-amber-400/10 text-amber-200"
                            : "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
                        }`}
                      >
                        {item.statusLabel}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-xs uppercase tracking-wider text-indigo-300">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-300">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.07] pt-4">
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                      {item.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
