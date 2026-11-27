"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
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
  const nameParts = profile.name.trim().split(/\s+/);
  const firstName = (nameParts[0] || "SAGAR").toUpperCase();
  const lastName = (nameParts.slice(1).join(" ") || "GUPTA").toUpperCase();

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20"
    >
      {/* Top HUD Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-[11px] tracking-[0.24em] text-pink-200/70">
          PORTFOLIO • 2026
        </span>

        {/* Live availability indicator */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-pink-300/30 bg-[#140b18]/85 px-4 py-1.5 text-xs font-medium text-pink-100 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {profile.availability.isAvailable && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-300 opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-300" />
          </span>
          <span>{profile.availability.text}</span>
        </motion.div>

        <span className="hidden font-mono text-[11px] tracking-[0.2em] text-pink-200/70 sm:inline">
          {profile.location.toUpperCase()}
        </span>
      </div>

      {/* Main Hero Content with wide breathing room & crisp readability backdrop */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5 font-mono text-xs uppercase tracking-[0.38em] text-pink-200 sm:text-sm"
        >
          {profile.heroHeadlinePrefix}
        </motion.p>

        {/* Monumental Display Name */}
        <motion.h1
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-[family-name:var(--font-cinzel)] text-5xl font-bold tracking-[0.22em] sm:text-7xl lg:text-8xl"
        >
          <span className="bg-gradient-to-b from-white via-pink-100 to-pink-300 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(249,168,212,0.4)]">
            {firstName}
          </span>
          <span className="bg-gradient-to-b from-white via-rose-100 to-rose-300 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(253,164,175,0.4)]">
            {lastName}
          </span>
        </motion.h1>

        {/* Luminous Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-9 flex items-center gap-4"
          aria-hidden="true"
        >
          <span className="h-px w-20 bg-gradient-to-r from-transparent to-pink-300/70 sm:w-32" />
          <span className="inline-flex h-2.5 w-2.5 rotate-45 border border-pink-200 bg-pink-300/40 shadow-[0_0_16px_rgba(249,168,212,0.75)]" />
          <span className="h-px w-20 bg-gradient-to-l from-transparent to-rose-300/70 sm:w-32" />
        </motion.div>

        {/* Clean Frosted Text Card so background animations never clash with text */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-9 flex max-w-3xl flex-col items-center space-y-6 rounded-3xl border border-pink-200/15 bg-[#110815]/70 px-6 py-8 backdrop-blur-md sm:px-10 sm:py-9"
        >
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-pink-200 sm:text-sm">
            {profile.title}
          </p>

          {/* Animated Role Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-pink-100/90 sm:text-base">
            <span className="text-pink-200/70">Focused on</span>
            <span className="relative inline-flex h-10 min-w-[250px] items-center justify-center overflow-hidden rounded-xl border border-pink-300/30 bg-[#1c0f22]/90 px-4 font-[family-name:var(--font-display)] text-pink-200">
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
                    className="h-3.5 w-3.5 text-pink-300"
                    aria-hidden="true"
                  />
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-pink-100/85 sm:text-lg sm:leading-8">
            {profile.heroSummary}
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="mt-11 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="#github"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-pink-200 via-pink-300 to-rose-300 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(249,168,212,0.35)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(249,168,212,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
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
            className="inline-flex items-center gap-2.5 rounded-xl border border-pink-200/25 bg-[#140b18]/85 px-7 py-3.5 text-sm font-semibold text-pink-50 backdrop-blur-md transition-all duration-200 hover:border-pink-300/60 hover:bg-pink-300/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
          >
            <Download className="h-4 w-4 text-pink-300" aria-hidden="true" />
            Download Resume
          </a>
        </motion.div>

        {/* Social Links & Location */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34 }}
          className="mt-11 flex flex-wrap items-center justify-center gap-5 border-t border-pink-200/15 pt-8"
        >
          <div className="flex items-center gap-3.5">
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-pink-200/20 bg-[#140b18]/85 text-pink-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-300/55 hover:bg-pink-300/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              >
                <SocialIcon platform={link.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>

          <span className="hidden h-5 w-px bg-pink-200/20 sm:inline-block" />

          <span className="inline-flex items-center gap-2 text-xs text-pink-100/80 sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-pink-300" aria-hidden="true" />
            {profile.location}
          </span>
        </motion.div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-center px-4">
        <a
          href="#about"
          className="font-mono text-[11px] tracking-[0.25em] text-pink-200/65 transition-colors hover:text-pink-200"
        >
          SCROLL TO EXPLORE ↓
        </a>
      </div>
    </section>
  );
}
