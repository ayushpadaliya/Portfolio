"use client";

import Link from "next/link";
import { projects } from "@/lib/data";
import { getCategoryEmoji } from "@/lib/utils";
import {
  Section,
  StaggerContainer,
  FadeUpItem,
  ScaleHover,
} from "@/components/Animations";

export default function ProjectsSection() {
  return (
    <Section id="projects-section" className="py-20 sm:py-28 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium mb-4">
            Projects
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured <span className="gradient-text">work</span>
          </h2>
          <p className="text-foreground-secondary max-w-2xl mx-auto">
            Real projects with real impact. Each one built to solve a specific
            problem and deliver measurable results.
          </p>
        </div>

        {/* Projects Grid */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {projects.slice(0, 4).map((project) => (
            <FadeUpItem key={project.id}>
              <ScaleHover>
                <div
                  id={`project-${project.id}`}
                  className="group h-full rounded-2xl bg-surface border border-surface-border hover:border-accent-primary/30 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-accent-primary/5"
                >
                  {/* Project Image */}
                  <div className="relative h-48 sm:h-56 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 flex items-center justify-center overflow-hidden">
                    <div className="text-6xl opacity-30 group-hover:scale-110 transition-transform duration-500">
                      {getCategoryEmoji(project.category)}
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      {project.playStoreUrl && (
                        <a
                          href={project.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 text-xs font-medium bg-green-500/90 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 0 1 0 1.38l-2.302 2.302L15.196 12l2.502-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302L5.864 2.658z"/>
                          </svg>
                          Play Store
                        </a>
                      )}
                      <span className="px-3 py-1 text-xs font-medium bg-surface/80 backdrop-blur-sm text-foreground rounded-lg border border-surface-border">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8">
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent-primary transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-foreground-secondary text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium bg-accent-primary/10 text-accent-primary rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Result Highlight */}
                    <div className="p-3 rounded-xl bg-background-secondary border border-surface-border">
                      <p className="text-xs text-foreground-muted mb-1 font-medium uppercase tracking-wider">
                        Result
                      </p>
                      <p className="text-sm text-foreground-secondary line-clamp-2">
                        {project.result}
                      </p>
                    </div>
                  </div>
                </div>
              </ScaleHover>
            </FadeUpItem>
          ))}
        </StaggerContainer>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link
            href="/projects"
            id="projects-view-all"
            className="inline-flex items-center gap-2 px-8 py-4 bg-surface border border-surface-border text-foreground font-semibold rounded-xl hover:bg-surface-hover hover:border-surface-border-hover transition-all duration-300"
          >
            View All Projects
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </Section>
  );
}
