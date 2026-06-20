import type { Route } from "./+types/home";
import { Hero } from "~/components/hero/hero";
import { OverviewCards } from "~/components/overview-cards/overview-cards";
import { WhySection } from "~/components/why-section/why-section";
import { FeaturedPrograms } from "~/components/featured-programs/featured-programs";
import { LanguageGrid } from "~/components/language-grid/language-grid";
import { Testimonials } from "~/components/testimonials/testimonials";
import { CTABanner } from "~/components/cta-banner/cta-banner";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "LEXIQOUR — Learn the World. Taste the World." },
    { name: "description", content: "Professional certifications in Wines, Spirits, Sake and Hospitality Languages. India's premier institution for global beverage education." },
    { property: "og:title", content: "LEXIQOUR — School of Global Beverages" },
    { property: "og:description", content: "Professional certifications in Wines, Spirits, Sake and Hospitality Languages." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "keywords", content: "Wine Certification India, Spirits Certification, Sake Education, Hospitality Language Courses, Sommelier Training" },
  ];
}

export default function Home() {
  return (
    <main>
      <Hero />
      <OverviewCards />
      <WhySection />
      <FeaturedPrograms />
      <LanguageGrid />
      <Testimonials />
      <CTABanner />
    </main>
  );
}
