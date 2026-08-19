import RepoFile from "@/components/RepoFile";
import { FileText, Clock, FolderGit2 } from "lucide-react";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <RepoFile id="readme" path="README.md" icon={FileText}>
        <Hero />
      </RepoFile>

      <RepoFile id="stats" path="stats.md" icon={FileText}>
        <Stats />
      </RepoFile>

      <RepoFile id="about" path="about/about.md" icon={FileText}>
        <About />
      </RepoFile>
      <RepoFile id="experience" path="timeline/life.md" icon={Clock}>
        <Timeline />
      </RepoFile>
      <RepoFile id="projects" path="projects/index.md" icon={FolderGit2}>
        <Projects />
      </RepoFile>
      <RepoFile id="achievements" path="achievements.md" icon={FileText}>
        <Achievements />
      </RepoFile>
      <RepoFile id="skills" path="skills/skills.md" icon={FileText}>
        <Skills />
      </RepoFile>
      <RepoFile id="contact" path="contact/contact.md" icon={FileText}>
        <Contact />
      </RepoFile>
      <Footer />
    </>
  );
}
