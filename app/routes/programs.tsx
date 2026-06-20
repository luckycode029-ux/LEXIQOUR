import type { Route } from "./+types/programs";
import { IconGlassFull, IconGlassCocktail, IconLeaf, IconLanguage, IconCheck, IconUsers, IconClock, IconAward } from "@tabler/icons-react";
import { PageHero } from "~/components/page-hero/page-hero";
import { CTABanner } from "~/components/cta-banner/cta-banner";
import { SectionHeader } from "~/components/section-header/section-header";
import { programs } from "~/data/programs";
import { languages } from "~/data/languages";
import { Link } from "react-router";
import styles from "./programs.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Programs — LEXIQOUR School of Global Beverages" },
    { name: "description", content: "Explore LEXIQOUR's professional certifications in Wine, Spirits, Sake and Hospitality Languages. Rigorous programs for global careers." },
    { property: "og:title", content: "LEXIQOUR Programs" },
    { property: "og:type", content: "website" },
    { name: "keywords", content: "Wine Certification India, Spirits Certification, Sake Education, Hospitality Language Courses, Sommelier Training" },
  ];
}

const PROGRAM_ICONS = {
  wine: IconGlassFull,
  spirits: IconGlassCocktail,
  sake: IconLeaf,
  languages: IconLanguage,
};

export default function Programs() {
  return (
    <main>
      <PageHero
        label="Our Programs"
        title="Certifications for the Global Professional"
        subtitle="Rigorous, industry-aligned programs designed to advance your career in premium hospitality and the world of beverages."
      />

      <section className={styles.intro}>
        <div className={styles.container}>
          <SectionHeader
            label="Curriculum Overview"
            title="Four Pillars of Excellence"
            subtitle="Each program is independently valuable and collectively transformative. Study one or build a complete global profile."
          />
          <div className={styles.pillarsGrid}>
            {programs.map((prog) => {
              const Icon = PROGRAM_ICONS[prog.category];
              return (
                <a key={prog.id} href={`#${prog.id}`} className={styles.pillarLink}>
                  <div className={styles.pillarIcon}>
                    <Icon size={22} stroke={1.5} />
                  </div>
                  <span className={styles.pillarName}>{prog.title}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {programs.map((prog, i) => {
        const Icon = PROGRAM_ICONS[prog.category];
        const isAlt = i % 2 !== 0;
        return (
          <section
            key={prog.id}
            id={prog.id}
            className={`${styles.programSection} ${isAlt ? styles.altBg : ""}`}
          >
            <div className={styles.container}>
              <div className={styles.programHeader}>
                <div className={styles.programIconWrapper}>
                  <Icon size={32} stroke={1.5} />
                </div>
                <div>
                  <span className={styles.programCategory}>{prog.subtitle}</span>
                  <h2 className={styles.programTitle}>{prog.title}</h2>
                </div>
              </div>

              <div className={styles.programGrid}>
                <div className={styles.programMain}>
                  <p className={styles.programOverview}>{prog.overview}</p>

                  <div className={styles.outcomeBlock}>
                    <h3 className={styles.blockTitle}>Learning Outcomes</h3>
                    <ul className={styles.outcomeList} role="list">
                      {prog.outcomes.map((o) => (
                        <li key={o} className={styles.outcomeItem}>
                          <IconCheck size={15} stroke={2} className={styles.checkIcon} />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <aside className={styles.programMeta}>
                  <div className={styles.metaCard}>
                    <div className={styles.metaItem}>
                      <div className={styles.metaIcon}>
                        <IconUsers size={16} stroke={1.5} />
                      </div>
                      <div>
                        <span className={styles.metaLabel}>Who It Is For</span>
                        <ul className={styles.audienceList} role="list">
                          {prog.audience.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className={styles.metaDivider} />

                    <div className={styles.metaItem}>
                      <div className={styles.metaIcon}>
                        <IconClock size={16} stroke={1.5} />
                      </div>
                      <div>
                        <span className={styles.metaLabel}>Duration</span>
                        <span className={styles.metaValue}>{prog.duration}</span>
                      </div>
                    </div>

                    <div className={styles.metaDivider} />

                    <div className={styles.metaItem}>
                      <div className={styles.metaIcon}>
                        <IconAward size={16} stroke={1.5} />
                      </div>
                      <div>
                        <span className={styles.metaLabel}>Certification</span>
                        <span className={styles.metaValue}>{prog.certification}</span>
                      </div>
                    </div>

                    <Link to="/contact" className={styles.enrollButton}>
                      Enquire About This Program
                    </Link>
                  </div>
                </aside>
              </div>

              {prog.category === "languages" && (
                <div className={styles.languagesRow}>
                  {languages.map((lang) => (
                    <div key={lang.id} className={styles.langBadge}>
                      <span className={styles.langFlag}>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      <CTABanner
        title="Find the Right Program for You"
        buttonLabel="Contact Admissions"
        buttonHref="/contact"
      />
    </main>
  );
}
