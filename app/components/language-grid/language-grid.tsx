import { SectionHeader } from "~/components/section-header/section-header";
import { languages } from "~/data/languages";
import styles from "./language-grid.module.css";

export function LanguageGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Languages Offered"
          title="Speak the Language of Hospitality"
          subtitle="Our language programs are crafted for the beverage and hospitality industry — rooted in professional context, not textbooks."
          theme="dark"
        />
        <div className={styles.grid}>
          {languages.map((lang) => (
            <div key={lang.id} className={styles.langCard}>
              <div className={styles.flag}>{lang.flag}</div>
              <div className={styles.divider} />
              <h3 className={styles.langName}>{lang.name}</h3>
              <p className={styles.nativeName}>{lang.nativeName}</p>
              <p className={styles.description}>{lang.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
