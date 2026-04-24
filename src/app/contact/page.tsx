import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact | Ayush Padaliya — Get In Touch",
  description:
    "Ready to build your next Android app? Contact Ayush Padaliya to discuss your project. Available for freelance and contract work.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
