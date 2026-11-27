"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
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
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      <ParticleBackground actIndex={actIndex} />

      {/* Top Cinematic HUD Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-[11px] tracking-[0.22em] text-slate-400">
          PORTFOLIO • 2026
        </span>

        {/* Live availability indicator */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-[#060911]/80 px-3.5 py-1.5 text-xs font-medium text-emerald-200 backdrop-blur-md"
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

      {/* Main Centerpiece: Split Kinetic Name + Sagar's Real Photo + Elemental Vortex */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-6xl flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
        {/* Split Title + Centerpiece Portrait */}
        <div className="relative flex w-full flex-col items-center justify-center gap-6 lg:flex-row lg:gap-6">
          {/* Left Name Wing */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 text-center lg:order-1 lg:flex-1 lg:text-right"
          >
            <span className="block font-[family-name:var(--font-cinzel)] text-4xl font-bold tracking-[0.18em] text-transparent bg-gradient-to-b from-amber-100 via-slate-100 to-cyan-200/80 bg-clip-text drop-shadow-[0_0_24px_rgba(34,211,238,0.28)] sm:text-5xl xl:text-6xl">
              {firstName}
            </span>
          </motion.div>

          {/* Centerpiece Portrait with Rotating Elemental Ring & Real Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-1 mx-auto shrink-0 lg:order-2"
          >
            {/* Outer rotating prismatic halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2.4rem] bg-[conic-gradient(from_0deg,rgba(52,211,153,0.45),rgba(251,191,36,0.4),rgba(168,85,247,0.45),rgba(56,189,248,0.45),rgba(251,113,133,0.4),rgba(52,211,153,0.45))] opacity-70 blur-xl animate-[spin_14s_linear_infinite]"
            />

            <div className="relative h-[300px] w-[235px] overflow-hidden rounded-[2rem] border border-white/20 bg-[#060912] p-1.5 shadow-[0_0_60px_rgba(34,211,238,0.2)] sm:h-[360px] sm:w-[275px]">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : { scale: actIndex === 0 ? 1.08 : actIndex === 1 ? 1.04 : 1 }
                  }
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={profile.profileImage}
                    alt={profile.profileImageAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 235px, 275px"
                    className="object-cover object-[56%_14%]"
                  />
                </motion.div>

                {/* Cosmic vignette & rim blend so the photo sits seamlessly inside the dark universe */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_44%,rgba(4,5,10,0.68)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#04050a] via-[#04050a]/55 to-transparent"
                />

                {/* Bottom portrait caption */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/15 bg-[#060912]/80 px-3 py-1.5 backdrop-blur-md">
                  <span className="font-mono text-[10px] tracking-widest text-cyan-300">
                    SAGAR GUPTA
                  </span>
                  <span className="font-mono text-[10px] text-amber-200/90">
                    B.TECH CSE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Name Wing */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 text-center lg:flex-1 lg:text-left"
          >
            <span className="block font-[family-name:var(--font-cinzel)] text-4xl font-bold tracking-[0.18em] text-transparent bg-gradient-to-b from-amber-100 via-slate-100 to-indigo-200/80 bg-clip-text drop-shadow-[0_0_24px_rgba(168,85,247,0.28)] sm:text-5xl xl:text-6xl">
              {lastName}
            </span>
          </motion.div>
        </div>

        {/* Subtitle, Intro, Animated Role & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-7 flex max-w-2xl flex-col items-center text-center"
        >
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {profile.heroHeadlinePrefix}{" "}
            <span className="gradient-text">{profile.name}.</span>
          </h1>

          <p className="mt-2 font-mono text-xs font-medium tracking-wider text-amber-200/85 sm:text-sm">
            {profile.title}
          </p>

          {/* Animated Role Switcher */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-slate-200 sm:text-base">
            <span className="text-slate-400">Crafting</span>
            <span className="relative inline-flex h-8 min-w-[220px] items-center justify-center overflow-hidden rounded-lg border border-cyan-400/25 bg-[#090d18]/85 px-3 font-[family-name:var(--font-display)] text-cyan-300 backdrop-blur-md">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
            {profile.heroSummary}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.3)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(34,211,238,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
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
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#090d18]/80 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-amber-300/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Social Links & Location */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#090d18]/75 text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <SocialIcon platform={link.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>

            <span className="hidden h-5 w-px bg-white/15 sm:inline-block" />

            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300/85 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              {profile.location}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Cinematic Act Switcher (mirrors the 4-stage elemental sequence) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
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
