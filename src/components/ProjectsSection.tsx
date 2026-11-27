"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Maximize2,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GithubIcon } from "@/components/ui/TechIcon";
import {
  portfolioConfig,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

export function ProjectsSection() {
  const { projects } = portfolioConfig;
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All Projects");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All Projects"
      ? projects.items
      : projects.items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={projects.eyebrow}
          heading={projects.heading}
          subtitle={projects.subtitle}
        />

        {/* Category Filter Tabs */}
        <ScrollReveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-1.5"
          >
            {projects.categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm ${
                    isSelected
                      ? "text-slate-950"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -5 }}
                className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Preview Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-[#070a11]">
                  <Image
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-[#050507]/80 px-2.5 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.isSample && (
                      <span className="rounded-full border border-indigo-400/30 bg-indigo-950/80 px-2.5 py-1 font-mono text-[10px] text-indigo-200 backdrop-blur-md">
                        Sample
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Inspect details for ${project.title}`}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#050507]/85 px-2.5 py-1.5 text-xs font-medium text-slate-200 opacity-90 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:text-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Details
                  </button>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.shortDescription}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400/15 px-3.5 py-2.5 text-xs font-semibold text-cyan-200 ring-1 ring-inset ring-cyan-400/30 transition-colors hover:bg-cyan-400/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="mb-4 flex flex-wrap items-center gap-2 pr-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeProject.category}
                </span>
                {activeProject.isSample && (
                  <span className="rounded-full border border-indigo-400/25 bg-indigo-400/10 px-3 py-1 font-mono text-xs text-indigo-200">
                    Editable Sample Project
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="font-[family-name:var(--font-display)] text-2xl font-bold text-white"
              >
                {activeProject.title}
              </h3>

              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a11]">
                <Image
                  src={activeProject.previewImage}
                  alt={`${activeProject.title} preview`}
                  fill
                  sizes="(max-width: 768px) 95vw, 620px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.detailedDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Key Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/50"
                >
                  <GithubIcon className="h-4 w-4" />
                  View Repository
                </a>
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Open Live Demo
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
