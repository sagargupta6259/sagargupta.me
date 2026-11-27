"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ParticleBackground } from "@/components/ParticleBackground";
import { SocialIcon } from "@/components/ui/TechIcon";
import { portfolioConfig } from "@/data/portfolio";

export function HeroSection() {
  const { profile } = portfolioConfig;
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || profile.rotatingRoles.length <= 1) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReduced, profile.rotatingRoles.length]);

  const currentRole = profile.rotatingRoles[roleIndex] ?? profile.title;

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-16 sm:py-24"
    >
      <ParticleBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Intro & Actions */}
        <div className="lg:col-span-7">
          {/* Live availability indicator */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-emerald-200 sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {profile.availability.isAvailable && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  profile.availability.isAvailable
                    ? "bg-emerald-400"
                    : "bg-amber-400"
                }`}
              />
            </span>
            <span>{profile.availability.text}</span>
          </motion.div>

          {/* Main Introduction */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {profile.heroHeadlinePrefix}{" "}
            <span className="gradient-text">{profile.name}.</span>
          </motion.h1>

          {/* Professional Title */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-4 font-mono text-xs font-medium tracking-wide text-slate-300 sm:text-sm"
          >
            {profile.title}
          </motion.p>

          {/* Animated Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-4 flex flex-wrap items-center gap-2 text-lg font-medium text-slate-200 sm:text-xl"
          >
            <span className="text-slate-400">Focused on</span>
            <span className="relative inline-flex h-8 min-w-[230px] items-center overflow-hidden rounded-lg border border-cyan-400/20 bg-cyan-400/[0.06] px-3 font-[family-name:var(--font-display)] text-cyan-300">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Sparkles className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Short powerful introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {profile.heroSummary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.28)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(34,211,238,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Explore My Work
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links & Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6"
          >
            <div className="flex items-center gap-2.5">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.platform === "email" ? undefined : "_blank"}
                  rel={
                    link.platform === "email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={`${link.label} (${link.handle})`}
                  title={link.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <SocialIcon platform={link.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>

            <span className="hidden h-5 w-px bg-white/10 sm:inline-block" />

            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Right: Profile Image Placeholder & Engineering Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-emerald-500/15 blur-2xl"
            />
            <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-4 sm:p-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a10]">
                <Image
                  src={profile.profileImage}
                  alt={profile.profileImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#070a10]/90 px-4 py-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Current Stack
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">
                    Next.js • TypeScript • Node.js • C++
                  </p>
                </div>
                <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                  v2026
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
