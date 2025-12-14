import Hero from "../components/home/Hero";
import About from "@/components/home/About";
import Skills from "@/components/home/Skills";
import Experience from "@/components/home/Experience";
import Projects from "@/components/home/Projects";
import Certifications from "@/components/home/Certifications";
import Education from "@/components/home/Education";
import Contact from "@/components/home/Contact";
import Belt from "@/components/home/Belt";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sip dark:bg-black space-y-14 md:space-y-28">
      <Hero />
      <Belt />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <About />
      <Education />
      <Contact />
    </div>
  );
}
