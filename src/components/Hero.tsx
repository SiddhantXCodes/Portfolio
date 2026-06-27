"use client";

import { motion } from "framer-motion";
import styles from "@/styles/modules/Hero.module.css";

const skills = [
"React",
"Next.js",
"Flutter",
"Firebase",
"Node.js",
];

export default function Hero() {
return ( <section id="home" className={styles.hero}> <div className={styles.backgroundGlow}></div>


  <div className={styles.container}>

    {/* LEFT SIDE */}
    <div className={styles.left}>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={styles.badge}
      >
        🏆 Smart India Hackathon Winner
      </motion.div>

      <motion.h1
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={styles.title}
      >
        <span>SIDDHANT</span>
        <br />
        MISHRA
      </motion.h1>

      <h2 className={styles.subtitle}>
        Web Developer
     
        & Mobile App Developer
      </h2>

      <p className={styles.description}>
        Building scalable web applications, mobile apps,
        and government technology solutions that create
        real-world impact.
      </p>

      <div className={styles.skills}>
        {skills.map((skill) => (
          <div key={skill} className={styles.skill}>
            {skill}
          </div>
        ))}
      </div>

     <div className={styles.buttons}>
  <a
    href="#projects"
    className={styles.primaryButton}
  >
    Explore Work →
  </a>

  <a
    href="/siddhant_resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className={styles.secondaryButton}
  >
    Download Resume ↓
  </a>
</div>

    </div>

    {/* RIGHT SIDE */}

    <div className={styles.right}>

      <div className={styles.reactCard}>
        ⚛ React
      </div>

      <div className={styles.flutterCard}>
        📱 Flutter
      </div>

      <div className={styles.firebaseCard}>
        🔥 Firebase
      </div>

      <div className={styles.nodeCard}>
        🚀 Node.js
      </div>

    
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className={styles.globe}
      >
        <div className={styles.orbitOne}></div>
        <div className={styles.orbitTwo}></div>
        <div className={styles.orbitThree}></div>
      </motion.div>

      <div className={styles.profileCard}>
        <p className={styles.profileLabel}>
          DEVELOPER PROFILE
        </p>

        <h3>Siddhant Mishra</h3>

        <p className={styles.role}>
          Web & App Developer
        </p>

        <div className={styles.available}>
          ● Available for Opportunities
        </div>

        <div className={styles.stats}>
          <div>
            <h4>15+</h4>
            <span>Projects</span>
          </div>

          <div>
            <h4>2</h4>
            <span>Internships</span>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>


);
}
