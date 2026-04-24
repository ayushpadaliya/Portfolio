import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services | Ayush Padaliya — Android Development Services",
  description:
    "Android app development, MVP development, Firebase integration, API integration, and UI/UX improvement services by Ayush Padaliya.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
