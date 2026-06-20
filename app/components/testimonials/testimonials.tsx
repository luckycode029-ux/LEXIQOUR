import { IconQuote } from "@tabler/icons-react";
import { SectionHeader } from "~/components/section-header/section-header";
import { testimonials } from "~/data/testimonials";
import styles from "./testimonials.module.css";

export function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Student Stories"
          title="What Our Students Say"
          subtitle="Hear from the professionals whose careers have been transformed by LEXIQOUR education."
        />
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <blockquote key={t.id} className={styles.card}>
              <div className={styles.quoteIcon}>
                <IconQuote size={20} stroke={1.5} />
              </div>
              <p className={styles.quote}>{t.quote}</p>
              <footer className={styles.author}>
                <div className={styles.avatar}>{t.initials}</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{t.name}</span>
                  <span className={styles.authorRole}>
                    {t.role}, {t.organization}
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
