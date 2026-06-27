import styles from "@/styles/modules/About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>

        <div className={styles.header}>
          <span className={styles.label}>
            ABOUT ME
          </span>

          <h2 className={styles.heading}>
            Engineer.
            <span> Developer.</span>
            <br />
            Problem Solver.
          </h2>
        </div>

        <div className={styles.grid}>

          {/* PHOTO */}
          <div className={`${styles.card} ${styles.photoCard}`}>
            <img
              src="/profile.jpg"
              alt="Siddhant Mishra"
            />

            <div className={styles.availability}>
              <span></span>
              Available for Opportunities
            </div>
          </div>

          {/* PROFILE */}
          <div className={`${styles.card} ${styles.profileCard}`}>
            <span className={styles.cardLabel}>
              PROFILE
            </span>

            <h3>Siddhant Mishra</h3>

            <p className={styles.role}>
              Electronics & Communication Engineer
            </p>

            <p className={styles.description}>
              Full Stack Developer passionate about building
              scalable web applications, mobile apps and
              government technology solutions.
            </p>

            <div className={styles.badges}>
              <span>🏆 SIH Winner</span>
              <span>💻 Full Stack</span>
              <span>📱 Flutter</span>
              <span>🚀 Founder</span>
            </div>
          </div>

          {/* EDUCATION */}
          <div className={styles.card}>
            <span className={styles.cardLabel}>
              EDUCATION
            </span>

            <div className={styles.educationTag}>
              2020 – 2024
            </div>
            <div className={styles.metric}>
              B.Tech, Electronics & Communication (ECE)
            </div>

            <p>
              Bundelkhand Institute of Engineering &
              Technology, Jhansi
            </p>
            <div className={styles.educationTag}>
            2017 – 2018
            </div>
            <div className={styles.metric}>
              12th Grade (PCM) 
            </div>

            <p>
              Blue Bells Public School, Jhansi
            </p>
<div className={styles.educationTag}>
             2019 – 2020
            </div>
            <div className={styles.metric}>
              10th Grade (Science & Math) 
            </div>

            <p>
              Blue Bells Public School, Jhansi
            </p>
          </div>

          {/* EXPERIENCE */}
          <div className={styles.card}>
            <span className={styles.cardLabel}>
              EXPERIENCE
            </span>

            <div className={styles.experienceItem}>
              <h4>Central Ground Water Board</h4>
              <p>Web Developer Intern</p>
              <small>6 Months</small>
            </div>

            <div className={styles.experienceItem}>
              <h4>Ministry of Housing & Urban Affairs</h4>
              <p>Research Intern</p>
              <small>2 Months</small>
            </div>
          </div>

          {/* ACHIEVEMENTS */}
          <div className={`${styles.card} ${styles.achievementCard}`}>
            <span className={styles.cardLabel}>
              ACHIEVEMENTS
            </span>

            <ul>
              <li>🏆 Smart India Hackathon Winner</li>
              <li>💧 CGWB Internship</li>
              <li>🏛 MHUA Internship</li>
              <li>🚀 GovtJobsNotice Founder</li>
              <li>📱 15+ Projects Built</li>
            </ul>
          </div>



        </div>
      </div>
    </section>
  );
}