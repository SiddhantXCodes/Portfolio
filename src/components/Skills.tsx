import styles from "@/styles/modules/Skills.module.css";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiFlutter,
  SiDart,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostman,
  SiLinux,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <SiReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <SiCss /> },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  {
    title: "Mobile",
    skills: [
      { name: "Flutter", icon: <SiFlutter /> },
      { name: "Dart", icon: <SiDart /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Figma", icon: <SiFigma /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Linux", icon: <SiLinux /> },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className={styles.skills}
    >
      <div className={styles.container}>
        <span className={styles.label}>
          TECH STACK
        </span>

        <h2 className={styles.heading}>
          Technologies I use
          <span> every day.</span>
        </h2>

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className={styles.card}
            >
              <h3>{group.title}</h3>

              <div className={styles.tags}>
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={styles.tag}
                  >
                    <span className={styles.icon}>
                      {skill.icon}
                    </span>

                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}