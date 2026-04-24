"use client";

import Link from "next/link";
import { services } from "@/lib/data";
import {
  Section,
  StaggerContainer,
  FadeUpItem,
  ScaleHover,
} from "@/components/Animations";

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We discuss your project requirements, target audience, and business goals to create a clear roadmap.",
    icon: "🔍",
  },
  {
    step: "02",
    title: "Design & Plan",
    description:
      "I create wireframes and a technical plan, choosing the right architecture and tools for your project.",
    icon: "📐",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Agile development with regular updates and demo builds so you always know the progress.",
    icon: "⚡",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "Play Store deployment, performance monitoring, and ongoing support to keep your app running smoothly.",
    icon: "🚀",
  },
];

export default function ServicesPageClient() {
  return (
    <div className="pt-20 sm:pt-24">
      {/* Page Header */}
      <Section className="py-16 sm:py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium mb-4">
            Services
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            How I can <span className="gradient-text">help you</span>
          </h1>
          <p className="text-foreground-secondary text-lg max-w-2xl mx-auto">
            From idea validation to Play Store launch — end-to-end Android
            development services tailored for your business needs.
          </p>
        </div>
      </Section>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service) => (
            <FadeUpItem key={service.id}>
              <ScaleHover>
                <div
                  id={`service-detail-${service.id}`}
                  className="group h-full p-8 rounded-2xl bg-surface border border-surface-border hover:border-accent-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-accent-primary/5"
                >
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-accent-primary/10 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent-primary transition-colors duration-200">
                    {service.title}
                  </h2>

                  {/* Description */}
                  <p className="text-foreground-secondary text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-foreground-secondary"
                      >
                        <div className="w-5 h-5 rounded-md bg-accent-primary/10 flex items-center justify-center flex-shrink-0">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-accent-primary"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScaleHover>
            </FadeUpItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Process Section */}
      <Section className="py-16 sm:py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium mb-4">
              Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How we&apos;ll <span className="gradient-text">work together</span>
            </h2>
            <p className="text-foreground-secondary max-w-xl mx-auto">
              A transparent, structured process that keeps you informed at every
              step.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <FadeUpItem key={step.step}>
                <div className="relative h-full p-6 rounded-2xl bg-surface border border-surface-border">
                  {/* Step Number */}
                  <div className="text-5xl font-bold text-accent-primary/10 mb-4">
                    {step.step}
                  </div>
                  <div className="text-2xl mb-3">{step.icon}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-foreground-secondary leading-relaxed">
                    {step.description}
                  </p>

                  {/* Connector */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 text-foreground-muted">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </FadeUpItem>
            ))}
          </StaggerContainer>
        </div>
      </Section>

      {/* CTA */}
      <Section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Let&apos;s build something{" "}
            <span className="gradient-text">amazing</span>
          </h2>
          <p className="text-foreground-secondary text-lg mb-8">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s
            discuss how I can help bring your idea to life.
          </p>
          <Link
            href="/contact"
            id="services-page-cta"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            Start a Conversation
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
      </Section>
    </div>
  );
}
