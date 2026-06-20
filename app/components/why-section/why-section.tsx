import { IconWorld, IconCertificate, IconTrendingUp } from "@tabler/icons-react";
import { SectionHeader } from "~/components/section-header/section-header";
import styles from "./why-section.module.css";

const PILLARS = [
  {
    Icon: IconWorld,
    title: "Global Education",
    description:
      "Our curriculum is benchmarked against international standards, drawing from wine and spirits traditions across Europe, Asia, and beyond. Study what the world's best institutions teach.",
  },
  {
    Icon: IconCertificate,
    title: "Industry-Relevant Skills",
    description:
      "Every program is designed in consultation with working professionals. What you learn at LEXIQOUR translates directly into confident, competent practice in premium hospitality settings.",
  },
  {
    Icon: IconTrendingUp,
    title: "Career Advancement",
    description:
      "Our graduates secure positions at Michelin-starred restaurants, luxury hotels, and international beverage companies. LEXIQOUR certification is your credential for a global career.",
  },
];

export function WhySection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Why LEXIQOUR"
          title="Education That Elevates"
          subtitle="We exist to prepare the next generation of global hospitality leaders."
        />
        <div className={styles.grid}>
          {PILLARS.map(({ Icon, title, description }) => (
            <div key={title} className={styles.pillar}>
              <div className={styles.iconWrapper}>
                <Icon size={26} stroke={1.5} />
              </div>
              <h3 className={styles.pillarTitle}>{title}</h3>
              <p className={styles.pillarDescription}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
