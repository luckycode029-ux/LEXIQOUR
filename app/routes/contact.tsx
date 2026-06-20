import type { Route } from "./+types/contact";
import { PageHero } from "~/components/page-hero/page-hero";
import { ContactForm } from "~/components/contact-form/contact-form";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact LEXIQOUR — Get in Touch" },
    { name: "description", content: "Contact LEXIQOUR to learn more about our wine, spirits, sake, and hospitality language certification programs. We are here to help." },
    { property: "og:title", content: "Contact LEXIQOUR" },
    { property: "og:type", content: "website" },
  ];
}

export default function Contact() {
  return (
    <main>
      <PageHero
        label="Contact Us"
        title="Let's Start a Conversation"
        subtitle="Have a question about admissions, programs, or corporate partnerships? Our team is ready to help."
      />
      <ContactForm />
    </main>
  );
}
