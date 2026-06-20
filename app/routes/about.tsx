import type { Route } from "./+types/about";
import { Link } from "react-router";
import { PageHero } from "~/components/page-hero/page-hero";
import { SectionHeader } from "~/components/section-header/section-header";
import { Timeline } from "~/components/timeline/timeline";
import { CTABanner } from "~/components/cta-banner/cta-banner";
import styles from "./about.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About LEXIQOUR — School of Global Beverages" },
    { name: "description", content: "Learn about LEXIQOUR's mission, vision, and approach to global beverage and hospitality language education." },
    { property: "og:title", content: "About LEXIQOUR" },
    { property: "og:type", content: "website" },
  ];
}

const DIFFERENCES = [
  {
    title: "Beverage + Language, Together",
    description:
      "We are the only institution in India that combines professional beverage certifications with hospitality language education in a unified curriculum.",
  },
  {
    title: "Industry-Led Faculty",
    description:
      "Our instructors are not academics alone. They are active sommeliers, beverage directors, and hospitality professionals with global credentials.",
  },
  {
    title: "Globally Benchmarked Standards",
    description:
      "Our curriculum is designed to align with the standards set by international bodies, ensuring your qualification carries weight wherever you go.",
  },
  {
    title: "Career-First Approach",
    description:
      "Every program is structured around the real demands of premium hospitality. We measure success not just by certificates, but by careers elevated.",
  },
];

export default function About() {
  return (
    <main>
      <PageHero
        label="Our Story"
        title="Redefining Beverage Education in India"
        subtitle="LEXIQOUR was built on the belief that global careers are built on global knowledge — of wines, spirits, sake, and the languages that connect them."
      />

      {/* Mission */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.twoCol}>
            <div className={styles.textBlock}>
              <SectionHeader label="Our Mission" title="Educating Global Professionals" align="left" />
              <p className={styles.bodyText}>
                LEXIQOUR exists to provide India's hospitality and beverage professionals with the highest quality
                education in wines, spirits, sake, and the languages of international service.
              </p>
              <p className={styles.bodyText}>
                We bridge the gap between local talent and global opportunity — equipping our graduates with
                certified expertise that is respected by the world's finest establishments.
              </p>
            </div>
            <div className={styles.logoDisplay}>
              <img src="/logo.jpg" alt="LEXIQOUR" className={styles.logoImage} />
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <div className={styles.twoCol}>
            <div className={styles.visionQuote}>
              <div className={styles.quoteAccent} />
              <p className={styles.visionText}>
                &ldquo;To become the most respected institution for beverage and hospitality education in
                Asia — where world-class certifications meet the cultures that created them.&rdquo;
              </p>
            </div>
            <div className={styles.textBlock}>
              <SectionHeader label="Our Vision" title="A Global Standard, Set in India" align="left" />
              <p className={styles.bodyText}>
                We envision LEXIQOUR as the definitive institution for global beverage education in Asia — the
                school that the world's leading hospitality employers trust and seek out.
              </p>
              <p className={styles.bodyText}>
                By 2030, we aim to have alumni placed in Michelin-starred restaurants, luxury hotel groups, and
                top wine and spirits companies across five continents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeader
            label="Our Approach"
            title="Rigorous. Practical. Globally Relevant."
            subtitle="We don't teach theory in isolation. Every concept is grounded in professional practice, sensory experience, and real-world hospitality contexts."
          />
          <div className={styles.approachGrid}>
            <div className={styles.approachItem}>
              <span className={styles.approachNumber}>01</span>
              <h4 className={styles.approachTitle}>Structured Learning Paths</h4>
              <p className={styles.approachText}>Progressive curriculum from foundational to advanced levels, ensuring depth and mastery at each stage.</p>
            </div>
            <div className={styles.approachItem}>
              <span className={styles.approachNumber}>02</span>
              <h4 className={styles.approachTitle}>Sensory Education</h4>
              <p className={styles.approachText}>Tasting, evaluation, and palate development are central to every beverage program we offer.</p>
            </div>
            <div className={styles.approachItem}>
              <span className={styles.approachNumber}>03</span>
              <h4 className={styles.approachTitle}>Cultural Context</h4>
              <p className={styles.approachText}>We teach beverages and languages within the cultural frameworks that give them meaning and professional relevance.</p>
            </div>
            <div className={styles.approachItem}>
              <span className={styles.approachNumber}>04</span>
              <h4 className={styles.approachTitle}>Industry Integration</h4>
              <p className={styles.approachText}>Real industry insights, guest lecturers, and professional networking form the backbone of our student experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Different */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <SectionHeader
            label="Why We Are Different"
            title="Built Differently, By Design"
            subtitle="LEXIQOUR was not built to follow. It was built to lead."
          />
          <div className={styles.differencesGrid}>
            {DIFFERENCES.map((d) => (
              <div key={d.title} className={styles.differenceCard}>
                <h4 className={styles.differenceTitle}>{d.title}</h4>
                <p className={styles.differenceText}>{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeader label="Our Journey" title="From Vision to Institution" />
        </div>
        <Timeline />
      </section>

      <CTABanner
        title="Ready to Begin Your Journey?"
        buttonLabel="Explore Programs"
        buttonHref="/programs"
      />
    </main>
  );
}
