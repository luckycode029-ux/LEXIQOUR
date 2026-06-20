import { Link } from "react-router";
import type { ComponentType } from "react";
import styles from "./program-card.module.css";

interface ProgramCardProps {
  icon: ComponentType<{ size?: number; stroke?: number }>;
  category: string;
  title: string;
  description: string;
  href: string;
  className?: string;
}

export function ProgramCard({ icon: Icon, category, title, description, href, className }: ProgramCardProps) {
  return (
    <article className={`${styles.card} ${className ?? ""}`}>
      <div className={styles.iconWrapper}>
        <Icon size={28} stroke={1.5} />
      </div>
      <span className={styles.category}>{category}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <Link to={href} className={styles.learnMore}>
        Learn More &rarr;
      </Link>
    </article>
  );
}
