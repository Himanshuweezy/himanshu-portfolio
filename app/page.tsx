import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProblemSolver from "@/components/ProblemSolver";
import Approach from "@/components/Approach";
import CaseStudies from "@/components/CaseStudies";
import PassionLab from "@/components/PassionLab";
import Competencies from "@/components/Competencies";
import TechnicalSkills from "@/components/TechnicalSkills";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main style={{ backgroundColor: "#0A0A0A" }}>
      <Navbar />
      <Hero />
      <About />
      <ProblemSolver />
      <Approach />
      <CaseStudies />
      <PassionLab />
      <Competencies />
      <TechnicalSkills />
      <Timeline />
      <Contact />
    </main>
  );
}
