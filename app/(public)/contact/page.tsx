import type { Metadata } from "next";
import { ContactSection } from "@/components/public/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Warsame Mohamed Kahiye about accounting and finance opportunities.",
};

export default function ContactPage() {
  return <ContactSection />;
}
