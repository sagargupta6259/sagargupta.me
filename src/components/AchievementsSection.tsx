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
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={achievements.eyebrow}
          heading={achievements.heading}
          subtitle={achievements.subtitle}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.items.map((item, idx) => {
            const Icon = getAchievementIcon(item.category);
            return (
              <ScrollReveal key={item.id} delay={idx * 0.05}>
                <article className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-7">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/15 text-[#22D3EE]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#5EEAD4]/35 bg-[#5EEAD4]/15 px-3 py-1 font-mono text-[11px] text-[#5EEAD4]">
                        {item.statusLabel}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-xs uppercase tracking-wider text-[#5EEAD4]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-[#E6FAFF]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#22D3EE]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#E6FAFF]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#22D3EE]/15 pt-4">
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5EEAD4] transition-colors hover:text-[#22D3EE]"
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
