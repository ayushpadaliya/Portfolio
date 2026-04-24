"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import { getCategoryEmoji } from "@/lib/utils";
import {
  Section,
  ScaleHover,
} from "@/components/Animations";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function ProjectsPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-20 sm:pt-24">
      {/* Page Header */}
      <Section className="py-16 sm:py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium mb-4">
            Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-foreground-secondary text-lg max-w-2xl mx-auto">
            Each project is built to solve real problems and deliver measurable
            results. Here&apos;s a look at what I&apos;ve shipped.
          </p>
        </div>
      </Section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-accent-primary text-white shadow-lg shadow-accent-primary/25"
                  : "bg-surface border border-surface-border text-foreground-secondary hover:text-foreground hover:border-surface-border-hover"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {filtered.map((project) => (
              <ScaleHover key={project.id}>
                <div
                  id={`project-detail-${project.id}`}
                  className="group rounded-2xl bg-surface border border-surface-border hover:border-accent-primary/30 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-accent-primary/5"
                >
                  {/* Project Image */}
                  <div className="relative h-52 sm:h-64 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 flex items-center justify-center overflow-hidden">
                    <div className="text-7xl opacity-30 group-hover:scale-110 transition-transform duration-500">
                      {getCategoryEmoji(project.category)}
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      {project.playStoreUrl && (
                        <a
                          href={project.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 text-xs font-semibold bg-green-500/90 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center gap-1.5 shadow-md"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 0 1 0 1.38l-2.302 2.302L15.196 12l2.502-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302L5.864 2.658z"/>
                          </svg>
                          Live on Play Store
                        </a>
                      )}
                      <span className="px-3 py-1 text-xs font-medium bg-surface/80 backdrop-blur-sm text-foreground rounded-lg border border-surface-border">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent-primary transition-colors duration-200">
                      {project.title}
                    </h2>
                    <p className="text-foreground-secondary leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium bg-accent-primary/10 text-accent-primary rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Details */}
                    <button
                      onClick={() =>
                        setExpandedProject(
                          expandedProject === project.id ? null : project.id
                        )
                      }
                      className="flex items-center gap-2 text-accent-primary text-sm font-medium hover:gap-3 transition-all duration-200"
                    >
                      {expandedProject === project.id
                        ? "Show Less"
                        : "View Details"}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-transform duration-200 ${
                          expandedProject === project.id ? "rotate-180" : ""
                        }`}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>

                    <AnimatePresence>
                      {expandedProject === project.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 space-y-4">
                            {/* Problem */}
                            <div className="p-4 rounded-xl bg-background-secondary border border-surface-border">
                              <h4 className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-red-400" />
                                Problem
                              </h4>
                              <p className="text-sm text-foreground-secondary">
                                {project.problem}
                              </p>
                            </div>

                            {/* Solution */}
                            <div className="p-4 rounded-xl bg-background-secondary border border-surface-border">
                              <h4 className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-accent-primary" />
                                Solution
                              </h4>
                              <p className="text-sm text-foreground-secondary">
                                {project.solution}
                              </p>
                            </div>

                            {/* Result */}
                            <div className="p-4 rounded-xl bg-accent-primary/5 border border-accent-primary/20">
                              <h4 className="text-xs font-semibold text-accent-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-400" />
                                Result
                              </h4>
                              <p className="text-sm text-foreground-secondary">
                                {project.result}
                              </p>
                            </div>

                            {/* Play Store Link */}
                            {project.playStoreUrl && (
                              <a
                                href={project.playStoreUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 hover:-translate-y-0.5"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 0 1 0 1.38l-2.302 2.302L15.196 12l2.502-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302L5.864 2.658z"/>
                                </svg>
                                View on Google Play
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </ScaleHover>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
