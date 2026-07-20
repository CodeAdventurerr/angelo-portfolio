import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import SideQuest from "./components/SideQuest";
import Contact from "./components/Contact";
import AnimatedSection from "./components/AnimatedSection";

export default function Home() {
  return (
    <div
      className="
      min-h-screen
      bg-[#FAFAFA]
      dark:bg-black
      text-black
      dark:text-white
      transition-colors
      duration-300
      "
    >

      <AnimatedSection>
        <Hero />
      </AnimatedSection>

      <AnimatedSection>
        <About />
      </AnimatedSection>

      <AnimatedSection>
        <Projects />
      </AnimatedSection>

      <AnimatedSection>
        <Skills />
      </AnimatedSection>

      <AnimatedSection>
        <SideQuest />
      </AnimatedSection>

      <AnimatedSection>
        <Contact />
      </AnimatedSection>
    </div>
  );
}
