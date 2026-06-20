import styles from "./page-hero.module.css";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ label, title, subtitle }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <span className={styles.label}>{label}</span>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerDot}>&#9670;</span>
          <span className={styles.dividerLine} />
        </div>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
}
