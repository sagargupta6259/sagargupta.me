"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { ParticleBackground } from "@/components/ParticleBackground";
import { SocialIcon } from "@/components/ui/TechIcon";
import { portfolioConfig } from "@/data/portfolio";

const HERO_ACTS = [
  {
    code: "01 / 04",
    label: "AWAKENING",
    subtitle: "Beyond the code, ideas converge.",
  },
  {
    code: "02 / 04",
    label: "RESONANCE",
    subtitle: "Craft, logic, and motion in equilibrium.",
  },
  {
    code: "03 / 04",
    label: "SAGAR GUPTA",
    subtitle: "Full Stack Engineer • Systems & Web Architecture.",
  },
  {
    code: "04 / 04",
    label: "EXPLORE",
    subtitle: "Ready to build, ship, and scale.",
  },
];

export function HeroSection() {
  const { profile } = portfolioConfig;
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [actIndex, setActIndex] = useState(2);

  useEffect(() => {
    if (prefersReduced || profile.rotatingRoles.length <= 1) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReduced, profile.rotatingRoles.length]);

  useEffect(() => {
    if (prefersReduced) return;
    const actTimer = window.setInterval(() => {
      setActIndex((prev) => (prev + 1) % HERO_ACTS.length);
    }, 5200);
    return () => window.clearInterval(actTimer);
  }, [prefersReduced]);

  const currentRole = profile.rotatingRoles[roleIndex] ?? profile.title;
  const currentAct = HERO_ACTS[actIndex] ?? HERO_ACTS[2];
  const nameParts = profile.name.trim().split(/\s+/);
  const firstName = (nameParts[0] || "SAGAR").toUpperCase();
  const lastName = (nameParts.slice(1).join(" ") || "GUPTA").toUpperCase();

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      <ParticleBackground actIndex={actIndex} />

      {/* Top Cinematic HUD Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-[11px] tracking-[0.22em] text-slate-400">
          PORTFOLIO • 2026
        </span>

        {/* Live availability indicator */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-[#060911]/85 px-4 py-1.5 text-xs font-medium text-emerald-200 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {profile.availability.isAvailable && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                profile.availability.isAvailable
                  ? "bg-emerald-400"
                  : "bg-amber-400"
              }`}
            />
          </span>
          <span>{profile.availability.text}</span>
        </motion.div>

        <span className="hidden font-mono text-[11px] tracking-[0.2em] text-amber-200/80 sm:inline">
          {currentAct.code} — {currentAct.label}
        </span>
      </div>

      {/* Main Hero Content with generous vertical & horizontal spacing */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">
        {/* Eyebrow greeting */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-cyan-300/90 sm:text-sm"
        >
          {profile.heroHeadlinePrefix}
        </motion.p>

        {/* Monumental Display Name */}
        <motion.h1
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-[family-name:var(--font-cinzel)] text-5xl font-bold tracking-[0.2em] sm:text-7xl lg:text-8xl"
        >
          <span className="bg-gradient-to-b from-amber-100 via-white to-cyan-200/85 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(34,211,238,0.35)]">
            {firstName}
          </span>
          <span className="bg-gradient-to-b from-amber-100 via-white to-indigo-200/85 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(168,85,247,0.35)]">
            {lastName}
          </span>
        </motion.h1>

        {/* Subtle luminous divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-7 flex items-center gap-4"
          aria-hidden="true"
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-400/60 sm:w-28" />
          <span className="inline-flex h-2.5 w-2.5 rotate-45 border border-amber-300/80 bg-cyan-300/30 shadow-[0_0_16px_rgba(34,211,238,0.65)]" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-indigo-400/60 sm:w-28" />
        </motion.div>

        {/* Professional Title & Animated Role */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-7 flex max-w-3xl flex-col items-center space-y-5 text-center"
        >
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-amber-200/90 sm:text-sm">
            {profile.title}
          </p>

          {/* Animated Role Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-200 sm:text-base">
            <span className="text-slate-400">Currently focused on</span>
            <span className="relative inline-flex h-9 min-w-[235px] items-center justify-center overflow-hidden rounded-xl border border-cyan-400/25 bg-[#070b14]/90 px-4 font-[family-name:var(--font-display)] text-cyan-300 backdrop-blur-md">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="inline-flex items-center gap-2"
                >
                  <Sparkles
                    className="h-3.5 w-3.5 text-amber-300"
                    aria-hidden="true"
                  />
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="max-w-2xl pt-1 text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8">
            {profile.heroSummary}
          </p>
        </motion.div>

        {/* CTA Buttons with generous separation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.3)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(34,211,238,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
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
            className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#070b14]/85 px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-amber-300/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Download className="h-4 w-4 text-amber-300" aria-hidden="true" />
            Download Resume
          </a>
        </motion.div>

        {/* Social Links & Location */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-5 border-t border-white/[0.08] pt-7"
        >
          <div className="flex items-center gap-3">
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#070b14]/80 text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <SocialIcon platform={link.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>

          <span className="hidden h-5 w-px bg-white/15 sm:inline-block" />

          <span className="inline-flex items-center gap-2 text-xs text-slate-300/90 sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            {profile.location}
          </span>
        </motion.div>
      </div>

      {/* Bottom Cinematic Act Switcher */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {HERO_ACTS.map((act, idx) => {
            const active = idx === actIndex;
            return (
              <button
                key={act.code}
                type="button"
                onClick={() => setActIndex(idx)}
                aria-label={`Switch background mood to ${act.label}`}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider transition-all ${
                  active
                    ? "border-amber-300/60 bg-amber-300/15 text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.2)]"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                }`}
              >
                {act.code.split(" / ")[0]} • {act.label}
              </button>
            );
          })}
        </div>

        <p className="hidden font-mono text-[11px] italic text-slate-400 md:block">
          {currentAct.subtitle}
        </p>
      </div>
    </section>
  );
}
