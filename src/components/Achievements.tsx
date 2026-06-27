import styles from "@/styles/modules/Achievements.module.css";

const achievements = [
  {
    icon: "🏆",
    title: "Smart India Hackathon",
    subtitle: "National Winner",
    description:
      "Won Smart India Hackathon by developing a government technology solution.",
  },
  {
    icon: "🌍",
    title: "CGWB Internship",
    subtitle: "Web Developer",
    description:
      "Built OASIS-G platform for groundwater and isotope data visualization.",
  },
  {
    icon: "🏛️",
    title: "MHUA Internship",
    subtitle: "Research Intern",
    description:
      "Worked on Mission Amrit Sarovar and water body analysis projects.",
  },
  {
    icon: "💻",
    title: "15+ Projects",
    subtitle: "Full Stack Development",
    description:
      "Built web apps, mobile apps and government technology solutions.",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className={styles.achievements}
    >
  
      <div className={styles.container}>

        <span className={styles.label}>
          ACHIEVEMENTS
        </span>

        <h2 className={styles.heading}>
          Recognition earned through
          <span> innovation.</span>
        </h2>

        <div className={styles.grid}>
          {achievements.map((item) => (
            <div
              key={item.title}
              className={styles.card}
            >
              <div className={styles.icon}>
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <h4>{item.subtitle}</h4>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </div>
   
    </section>
  );
}