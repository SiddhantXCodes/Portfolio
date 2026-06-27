import styles from "@/styles/modules/Projects.module.css";

const projects = [
  {
    title: "OASIS-G",
    subtitle: "Government Water Visualization Platform",
    description:
      "Built during CGWB Internship. Interactive GIS platform for isotopic and water analysis visualization with advanced mapping and analytics.",
    image: "/projects/oasis.png",
    tech: ["⚛ React", "🔥 Firebase", "🗺 Leaflet", "🌍 GIS"],
    status: "FEATURED",
    codeLink: "",
    demoLink: "https://cgwb.gov.in/"
  },
  {
    title: "GovtJobsNotice",
    subtitle: "Government Jobs & Exam Portal",
    description:
      "SEO optimized portal providing latest government job updates, exam notifications, admit cards and results.",
    image: "/projects/govtjobsnotice.png",
    tech: ["🚀 Astro", "🎨 Tailwind", "📘 TypeScript", "🔍 SEO"],
    status: "LIVE",
    codeLink: "https://github.com/yourusername/govtjobsnotice",
    demoLink: "https://govtjobsnotice.com/"
  },
  {
    title: "SpeedMathsPro",
    subtitle: "Flutter Learning Platform",
    description:
      "Cross-platform application focused on speed mathematics and competitive exam preparation.",
    image: "/projects/speedmathspro.webp",
    tech: ["📱 Flutter", "🔥 Firebase", "💎 Dart", "🔗 REST API"],
    status: "NEW",
    codeLink: "https://github.com/SiddhantXCodes/speedMathsPro-flutter-app",
    demoLink: "https://play.google.com/speedmathspro"
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.label}>FEATURED WORK</span>

            <h2 className={styles.heading}>
              Projects that
              <br />
              make an <span>impact.</span>
            </h2>
          </div>

          <p className={styles.headerText}>
            A selection of my best work solving real-world
            problems through code, design and innovation.
          </p>
        </div>

        {projects.map((project, index) => (
          <div
            key={project.title}
            className={`${styles.project} ${
              index % 2 === 1 ? styles.reverse : ""
            }`}
          >
            <div className={styles.number}>
              {String(index + 1).padStart(2, "0")}
            </div>

            <div className={styles.visual}>
              <div className={styles.glow}></div>

              <div className={styles.mockup}>
                <div className={styles.browserBar}>
                  <div className={styles.browserDots}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className={styles.browserUrl}>
                   {project.demoLink}
                  </div>
                </div>

                <img
                  src={project.image}
                  alt={project.title}
                />
              </div>
            </div>

            <div className={styles.content}>
              <span className={styles.status}>
                {project.status}
              </span>

              <h3>{project.title}</h3>

              <h4>{project.subtitle}</h4>

              <p>{project.description}</p>

              <div className={styles.tech}>
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className={styles.actions}>
                <a href={project.codeLink} className={styles.secondaryBtn}>
                 {project.codeLink ? "View Code" : "Code Is Private 🔒"}
                </a>

                <a href={project.demoLink} className={styles.primaryBtn}>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}