import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/About";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import {
  BackToTopButton,
  CursorGlow,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Strengths } from "@/components/Strengths";

export default function HomePage() {
  const resumePath = path.join(process.cwd(), "public", "resume.pdf");
  const hasResume = fs.existsSync(resumePath);

  return (
    <>
      <ScrollProgressBar />
      <CursorGlow />
      <Navbar />
      <main className="flex-1">
        <Hero hasResume={hasResume} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <Strengths />
        <Contact />
      </main>
      <Footer />
      <BackToTopButton />
    </>
  );
}
