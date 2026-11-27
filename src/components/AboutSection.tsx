import { Compass, GraduationCap, Heart, Rocket, Sparkles, User } from "lucide-react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioConfig } from "@/data/portfolio";

export function AboutSection() {
  const { about, profile } = portfolioConfig;

  const narrativeBlocks = [
    {
      icon: User,
      title: "Who I Am",
      body: about.personalIntro,
      accent: "text-cyan-300 border-cyan-400/25 bg-cyan-400/10",
    },
    {
      icon: GraduationCap,
      title: "Educational Background",
      body: about.education,
      accent: "text-indigo-300 border-indigo-400/25 bg-indigo-400/10",
    },
    {
      icon: Compass,
      title: "Technical Interests",
      body: about.technicalInterests,
      accent: "text-emerald-300 border-emerald-400/25 bg-emerald-400/10",
    },
    {
      icon: Sparkles,
      title: "Current Learning Journey",
      body: about.learningJourney,
      accent: "text-violet-300 border-violet-400/25 bg-violet-400/10",
    },
    {
      icon: Rocket,
      title: "Career Goals",
      body: about.careerGoals,
      accent: "text-sky-300 border-sky-400/25 bg-sky-400/10",
    },
    {
      icon: Heart,
      title: "What Drives Me",
      body: about.passion,
      accent: "text-rose-300 border-rose-400/25 bg-rose-400/10",
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left column: Profile Image & Quick Facts */}
          <ScrollReveal className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-5 sm:p-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a10]">
                <Image
                  src={profile.aboutImage}
                  alt={profile.profileImageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {about.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-100">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right column: Narrative Blocks */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {narrativeBlocks.map((block, index) => {
              const Icon = block.icon;
              return (
                <ScrollReveal key={block.title} delay={index * 0.05}>
                  <article className="glass-panel glass-panel-hover h-full rounded-2xl p-5 sm:p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${block.accent}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                        {block.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {block.body}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
