import { Link } from "react-router";
import { IconGlassFull, IconGlassCocktail, IconLeaf, IconLanguage } from "@tabler/icons-react";
import { SectionHeader } from "~/components/section-header/section-header";
import styles from "./overview-cards.module.css";

const CATEGORIES = [
  {
    Icon: IconGlassFull,
    title: "Wine",
    description:
      "Master the world's greatest wines through structured education in viticulture, tasting, and regional expertise.",
    href: "/programs",
  },
  {
    Icon: IconGlassCocktail,
    title: "Spirits",
    description:
      "Explore the art of distillation across whisky, gin, rum, and beyond with professional certification programs.",
    href: "/programs",
  },
  {
    Icon: IconLeaf,
    title: "Sake",
    description:
      "Discover Japan's liquid heritage from rice grain to glass with our dedicated sake education program.",
    href: "/programs",
  },
  {
    Icon: IconLanguage,
    title: "Hospitality Languages",
    description:
      "Communicate globally in Italian, French, Spanish, German, and Japanese through hospitality-focused language training.",
    href: "/programs",
  },
];

export function OverviewCards() {
  return (
    <section className={styles.section} id="overview">
      <div className={styles.container}>
        <SectionHeader
          label="What We Offer"
          title="A World-Class Curriculum"
          subtitle="Four pillars of global beverage and hospitality education, crafted for professionals who demand excellence."
        />
        <div className={styles.grid}>
          {CATEGORIES.map(({ Icon, title, description, href }) => (
            <Link to={href} key={title} className={styles.card}>
              <div className={styles.iconWrapper}>
                <Icon size={28} stroke={1.5} />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <div className={styles.cardDivider} />
              <p className={styles.cardDescription}>{description}</p>
              <span className={styles.learnMore}>Explore Program &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
