import styles from "@/styles/modules/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}></div>

      <div className={styles.container}>

        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.label}>
              SYSTEM STATUS
            </span>

            <h2>
              Siddhant
              <span> Mishra</span>
            </h2>

            <p>
              Full Stack Developer • Flutter Developer •
              Smart India Hackathon Winner
            </p>

            <div className={styles.status}>
              <span></span>
              AVAILABLE FOR OPPORTUNITIES
            </div>
          </div>

          <div className={styles.links}>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#timeline">Journey</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className={styles.center}>
          <div className={styles.card}>
            <h3>Let's Build Something Amazing</h3>

            <p>
              Open to Software Engineering,
              Full Stack Development and
              Product Development opportunities.
            </p>

            <a
              href="mailto:siddhant@email.com"
              className={styles.cta}
            >
              Connect Now →
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © 2026 Siddhant Mishra
          </p>

          <div className={styles.socials}>
            <a href="https://github.com">
              GitHub
            </a>

            <a href="https://linkedin.com">
              LinkedIn
            </a>

            <a href="mailto:siddhant@email.com">
              Email
            </a>
          </div>

          <p>
            Built with ❤️ using Next.js & Framer Motion
          </p>
        </div>

      </div>
    </footer>
  );
}