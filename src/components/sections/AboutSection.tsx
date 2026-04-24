"use client";

import { aboutText, skills, stats } from "@/lib/data";
import { Section, StaggerContainer, FadeUpItem, AnimatedCounter } from "@/components/Animations";

export default function AboutSection() {
  return (
    <Section id="about" className="py-20 sm:py-28 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Turning ideas into{" "}
            <span className="gradient-text">mobile reality</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - About Text */}
          <StaggerContainer className="space-y-6">
            <FadeUpItem>
              <p className="text-lg text-foreground-secondary leading-relaxed">
                {aboutText.intro}
              </p>
            </FadeUpItem>
            <FadeUpItem>
              <p className="text-base text-foreground-secondary leading-relaxed">
                {aboutText.detail}
              </p>
            </FadeUpItem>
            <FadeUpItem>
              <p className="text-base text-foreground-secondary leading-relaxed">
                {aboutText.focus}
              </p>
            </FadeUpItem>

            {/* Stats */}
            <FadeUpItem>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-surface border border-surface-border"
                  >
                    <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">
                      <AnimatedCounter value={stat.value} />
                    </div>
                    <p className="text-xs sm:text-sm text-foreground-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUpItem>
          </StaggerContainer>

          {/* Right - Skills */}
          <StaggerContainer className="space-y-6" staggerDelay={0.05}>
            <FadeUpItem>
              <h3 className="text-xl font-semibold text-foreground">
                Technical Skills
              </h3>
              <p className="text-sm text-foreground-secondary mt-1">
                Technologies and frameworks I work with daily
              </p>
            </FadeUpItem>
            <FadeUpItem>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2.5 text-sm font-medium rounded-xl bg-surface border border-surface-border text-foreground hover:border-accent-primary/40 hover:bg-accent-primary/5 hover:text-accent-primary transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeUpItem>
          </StaggerContainer>
        </div>
      </div>
    </Section>
  );
}
