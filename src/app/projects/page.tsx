import type { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects | Ayush Padaliya — Android Developer Portfolio",
  description:
    "Explore Android apps and mobile solutions built by Ayush Padaliya. Real projects with real business impact — from society management to e-commerce.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
