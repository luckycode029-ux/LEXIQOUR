import { Link } from "react-router";
import styles from "./cta-banner.module.css";

interface CTABannerProps {
  title?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CTABanner({
  title = "Start Your Global Learning Journey",
  buttonLabel = "Contact Us",
  buttonHref = "/contact",
}: CTABannerProps) {
  return (
    <section className={styles.banner}>
      <div className={styles.container}>
        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerDot}>&#9670;</span>
          <span className={styles.dividerLine} />
        </div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>
          Join a community of professionals elevating global hospitality — one certification at a time.
        </p>
        <Link to={buttonHref} className={styles.button}>
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
