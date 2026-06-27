import styles from "@/styles/modules/Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <span className={styles.label}>
          CONTACT.EXE
        </span>

        <h2 className={styles.heading}>
          Let's Build
          <span> Something Great</span>
        </h2>

        <div className={styles.terminal}>
          <div className={styles.topbar}>
            <span className={styles.red}></span>
            <span className={styles.yellow}></span>
            <span className={styles.green}></span>

            <p>terminal — siddhant.dev</p>
          </div>

          <div className={styles.body}>
            <div className={styles.line}>
              <span>$ whoami</span>
            </div>

            <div className={styles.output}>
              Siddhant Mishra
            </div>

            <div className={styles.line}>
              <span>$ role</span>
            </div>

            <div className={styles.output}>
              Full Stack Developer • Flutter Developer
            </div>

            <div className={styles.line}>
              <span>$ achievements</span>
            </div>

            <div className={styles.output}>
              Smart India Hackathon Winner
            </div>

            <div className={styles.line}>
              <span>$ status</span>
            </div>

            <div className={styles.available}>
              ● Available for Opportunities
            </div>

            <div className={styles.line}>
              <span>$ contact</span>
            </div>

            <div className={styles.output}>
              siddhant@email.com
            </div>

            <div className={styles.output}>
              linkedin.com/in/siddhant
            </div>

            <div className={styles.output}>
              github.com/siddhant
            </div>

            <div className={styles.line}>
              <span>$ hire-me</span>
              <div className={styles.cursor}></div>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <a
            href="mailto:siddhant@email.com"
            className={styles.primaryBtn}
          >
            Send Email ↗
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}