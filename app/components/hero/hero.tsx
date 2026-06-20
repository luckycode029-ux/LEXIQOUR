import { Link } from "react-router";
import { IconChevronDown } from "@tabler/icons-react";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero section">
      <div className={styles.content}>
        <div className={styles.crestWrapper}>
          <img src="/logo.jpg" alt="LEXIQOUR School of Global Beverages" className={styles.crest} />
        </div>

        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerDot}>&#9670;</span>
          <span className={styles.dividerLine} />
        </div>

        <p className={styles.schoolLabel}>School of Global Beverages</p>
        <h1 className={styles.headline}>Learn the World. Taste the World.</h1>
        <p className={styles.subheadline}>
          Professional certifications in Wines, Spirits, Sake and Hospitality Languages.
        </p>

        <div className={styles.ctas}>
          <Link to="/programs" className={styles.primaryCta}>
            Explore Programs
          </Link>
          <Link to="/contact" className={styles.secondaryCta}>
            Contact Us
          </Link>
        </div>

        <div className={styles.disciplines}>
          <span>Wine</span>
          <span className={styles.bullet}>&bull;</span>
          <span>Spirits</span>
          <span className={styles.bullet}>&bull;</span>
          <span>Sake</span>
          <span className={styles.bullet}>&bull;</span>
          <span>Hospitality Languages</span>
        </div>
      </div>

      <a href="#overview" className={styles.scrollDown} aria-label="Scroll to content">
        <IconChevronDown size={20} stroke={1.5} />
      </a>
    </section>
  );
}
