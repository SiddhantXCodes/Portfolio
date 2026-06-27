import styles from "@/styles/modules/Stats.module.css";

const stats = [
  {
    value: "15+",
    label: "Projects Built",
    icon: "🚀",
  },
  {
    value: "2",
    label: "Govt Internships",
    icon: "🏛",
  },
  {
    value: "1",
    label: "National Award",
    icon: "🏆",
  },
  {
    value: "20+",
    label: "Technologies",
    icon: "⚡",
  },
];

export default function Stats() {
  return (
    <section id="stats" className={styles.statsSection}>
      <div className={styles.header}>
        <span className={styles.sectionLabel}>
          DEVELOPER METRICS
        </span>

        <h2 className={styles.title}>
          Building Digital Products
          <span> That Create Impact.</span>
        </h2>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((item) => (
          <div
            key={item.label}
            className={styles.card}
          >
            <div className={styles.icon}>
              {item.icon}
            </div>

            <h3 className={styles.value}>
              {item.value}
            </h3>

            <p className={styles.label}>
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}