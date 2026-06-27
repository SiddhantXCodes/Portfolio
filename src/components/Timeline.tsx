import styles from "@/styles/modules/Timeline.module.css";

const timeline = [
  {
    date: "2018 - 2020",
    icon: "📖",
    title: "Class 10 (ICSE)",
    subtitle: "90%",
    side: "right",
    road: 0,
    description:
      "Completed secondary education and discovered my passion for technology.",
  },
  {
    date: "2020 - 2022",
    icon: "📚",
    title: "Class 12 (ISC)",
    subtitle: "80%",
    side: "left",
    road: 15,
    description:
      "Completed higher secondary education with PCM.",
  },
  {
    date: "Aug 2022",
    icon: "🏆",
    title: "Smart India Hackathon",
    subtitle: "National Winner",
    side: "right",
    road: 25,
    description:
      "Won Smart India Hackathon and developed a solution for CGWB.",
  },
  {
    date: "Jan 2024",
    icon: "💧",
    title: "CGWB Internship",
    subtitle: "Web Developer",
    side: "left",
    road: 42,
    description:
      "Built OASIS-G GIS platform for groundwater visualization.",
  },
  {
    date: "Apr 2024",
    icon: "🏛️",
    title: "MHUA Internship",
    subtitle: "Mission Amrit Sarovar",
    side: "right",
    road: 54,
    description:
      "Worked on water body research and analytics.",
  },
  {
    date: "Jul 2024",
    icon: "🎓",
    title: "B.Tech Graduation",
    subtitle: "BIET Jhansi",
    side: "left",
    road: 69,
    description:
      "Completed Electronics & Communication Engineering.",
  },
  {
    date: "May 2025",
    icon: "🚀",
    title: "GovtJobsNotice",
    subtitle: "Founder & Developer",
    side: "right",
    road: 78,
    description:
      "Started building a government jobs and examination portal.",
  },
  {
    date: "2026+",
    icon: "🚀",
    title: "Next Destination",
    subtitle: "Open To Opportunities",
    side: "left",
    road: 88,
    future: true,
    description:
      "Seeking Software Engineering, Full Stack Development, Product Development and Technology roles.",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className={styles.timeline}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <span className={styles.label}>MY JOURNEY</span>

          <h2 className={styles.heading}>
            The Road
          
            I'm Building
          </h2>

          <p className={styles.description}>
            Every milestone has shaped me into the developer and
            problem solver I am today. This journey is still in
            progress.
          </p>
        </div>

        <div className={styles.roadContainer}>
          <svg
            className={styles.road}
            viewBox="0 0 400 2200"
            preserveAspectRatio="none"
          >
            <path
              d="
                M200 0
                C340 180 40 350 200 550
                C360 760 40 950 200 1150
                C350 1350 60 1550 200 1750
                C340 1950 120 2100 200 2200
              "
            />
          </svg>

          {timeline.map((item, index) => (
            <div
              key={index}
              className={`
                ${styles.milestone}
                ${styles[item.side]}
                ${item.future ? styles.futureMilestone : ""}
              `}
              style={{
                top: `${item.road}%`,
              }}
            >
              <div
                className={`
                  ${styles.card}
                  ${item.future ? styles.futureCard : ""}
                `}
              >
                <span className={styles.date}>
                  {item.date}
                </span>

                <h3>{item.title}</h3>

                <h4>{item.subtitle}</h4>

                <p>{item.description}</p>

                {item.future && (
                  <div className={styles.progress}>
                    ● IN PROGRESS
                  </div>
                )}

                <div
                  className={`
                    ${styles.icon}
                    ${item.future ? styles.futureIcon : ""}
                  `}
                >
                  {item.icon}
                </div>
              </div>

              <div className={styles.marker}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}