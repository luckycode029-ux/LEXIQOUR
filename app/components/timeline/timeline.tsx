import styles from "./timeline.module.css";

const EVENTS = [
  {
    year: "2026",
    label: "Founded",
    description:
      "LEXIQOUR is established in Mumbai as India's first dedicated institution for global beverage and hospitality language education.",
  },
  {
    year: "2026",
    label: "Programs Launched",
    description:
      "Wine, Spirits, Sake, and Hospitality Language certification programs are introduced, with faculty drawn from top international institutions.",
  },
  {
    year: "2027",
    label: "International Partnerships",
    description:
      "Planned collaborations with leading beverage institutions and hospitality schools across Europe and Asia to strengthen global recognition.",
    upcoming: true,
  },
  {
    year: "2028",
    label: "Campus Expansion",
    description:
      "Dedicated tasting rooms, a professional hospitality lab, and an international student program are in the vision for our expanding campus.",
    upcoming: true,
  },
];

export function Timeline() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.track}>
          {EVENTS.map((event, i) => (
            <div key={i} className={`${styles.event} ${event.upcoming ? styles.upcoming : ""}`}>
              <div className={styles.yearWrapper}>
                <span className={styles.year}>{event.year}</span>
              </div>
              <div className={styles.connector}>
                <div className={styles.dot} />
                {i < EVENTS.length - 1 && <div className={styles.line} />}
              </div>
              <div className={styles.content}>
                <h4 className={styles.label}>{event.label}</h4>
                {event.upcoming && <span className={styles.badge}>Planned</span>}
                <p className={styles.description}>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
