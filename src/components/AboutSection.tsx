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
      accent: "text-pink-200 border-pink-300/30 bg-pink-300/15",
    },
    {
      icon: GraduationCap,
      title: "Educational Background",
      body: about.education,
      accent: "text-rose-200 border-rose-300/30 bg-rose-300/15",
    },
    {
      icon: Compass,
      title: "Technical Interests",
      body: about.technicalInterests,
      accent: "text-fuchsia-200 border-fuchsia-300/30 bg-fuchsia-300/15",
    },
    {
      icon: Sparkles,
      title: "Current Learning Journey",
      body: about.learningJourney,
      accent: "text-pink-200 border-pink-300/30 bg-pink-300/15",
    },
    {
      icon: Rocket,
      title: "Career Goals",
      body: about.careerGoals,
      accent: "text-rose-200 border-rose-300/30 bg-rose-300/15",
    },
    {
      icon: Heart,
      title: "What Drives Me",
      body: about.passion,
      accent: "text-pink-200 border-pink-300/30 bg-pink-300/15",
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Real Profile Photo & Quick Facts */}
          <ScrollReveal className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-pink-200/20 bg-[#120916]">
                <Image
                  src={profile.aboutImage}
                  alt={profile.profileImageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-[56%_14%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a060c]/65 via-transparent to-transparent"
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3.5">
                {about.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-pink-200/15 bg-pink-200/[0.04] px-4 py-3.5"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-pink-300/80">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-pink-50">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right column: Narrative Blocks */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {narrativeBlocks.map((block, index) => {
              const Icon = block.icon;
              return (
                <ScrollReveal key={block.title} delay={index * 0.05}>
                  <article className="glass-panel glass-panel-hover h-full rounded-2xl p-6 sm:p-7">
                    <div className="mb-4 flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${block.accent}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                        {block.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-pink-100/75">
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
