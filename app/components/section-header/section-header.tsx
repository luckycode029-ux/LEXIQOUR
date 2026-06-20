import cn from "classnames";
import styles from "./section-header.module.css";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({ label, title, subtitle, align = "center", theme = "light", className }: SectionHeaderProps) {
  return (
    <header className={cn(styles.header, styles[align], styles[theme], className)}>
      {label && <span className={styles.label}>{label}</span>}
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.ornament}>
        <span className={styles.ornamentLine} />
        <span className={styles.ornamentDiamond}>&#9670;</span>
        <span className={styles.ornamentLine} />
      </div>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  );
}
