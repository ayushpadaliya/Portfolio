"use client";

import Link from "next/link";
import { services } from "@/lib/data";
import {
  Section,
  StaggerContainer,
  FadeUpItem,
  ScaleHover,
} from "@/components/Animations";

export default function ServicesSection() {
  return (
    <Section id="services-section" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium mb-4">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What I can <span className="gradient-text">do for you</span>
          </h2>
          <p className="text-foreground-secondary max-w-2xl mx-auto">
            End-to-end Android development services tailored for startups and
            businesses looking to build or improve their mobile presence.
          </p>
        </div>

        {/* Services Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <FadeUpItem key={service.id}>
              <ScaleHover>
                <div
                  id={`service-${service.id}`}
                  className="group h-full p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border hover:border-accent-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-accent-primary/5"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-accent-primary/10 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent-primary transition-colors duration-200">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground-secondary text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-foreground-secondary"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-accent-primary flex-shrink-0"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScaleHover>
            </FadeUpItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/contact"
            id="services-cta"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            Discuss Your Project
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
