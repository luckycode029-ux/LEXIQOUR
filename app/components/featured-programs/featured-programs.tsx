import { IconGlassFull, IconGlassCocktail, IconLeaf, IconLanguage } from "@tabler/icons-react";
import { SectionHeader } from "~/components/section-header/section-header";
import { ProgramCard } from "~/components/program-card/program-card";
import styles from "./featured-programs.module.css";

const FEATURED = [
  {
    Icon: IconGlassFull,
    category: "Beverage Education",
    title: "Wine Certifications",
    description:
      "Comprehensive wine education from entry-level appreciation through advanced sommelier qualifications. Covering all major global wine regions.",
    href: "/programs",
  },
  {
    Icon: IconGlassCocktail,
    category: "Beverage Education",
    title: "Spirits Certifications",
    description:
      "From whisky to gin, rum to brandy — a complete professional journey through the world of distilled spirits and craft production.",
    href: "/programs",
  },
  {
    Icon: IconLeaf,
    category: "Beverage Education",
    title: "Sake Certification",
    description:
      "India's most comprehensive sake program. Explore Japanese brewing culture, regional styles, and professional service standards.",
    href: "/programs",
  },
  {
    Icon: IconLanguage,
    category: "Language & Culture",
    title: "Hospitality Languages",
    description:
      "Italian, French, Spanish, German, and Japanese — industry-specific language training for professionals in global hospitality.",
    href: "/programs",
  },
];

export function FeaturedPrograms() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Our Programs"
          title="Certifications for the Global Professional"
          subtitle="Rigorous, industry-aligned programs designed to advance your career in premium hospitality."
        />
        <div className={styles.grid}>
          {FEATURED.map(({ Icon, category, title, description, href }) => (
            <ProgramCard
              key={title}
              icon={Icon}
              category={category}
              title={title}
              description={description}
              href={href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
