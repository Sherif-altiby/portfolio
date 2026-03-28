"use client"

import About from "@/components/aboout/About";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/hero/Hero";
import Projects from "@/components/projects/Prjects";
import Skills from "@/components/skills/Skills";

export default function HomePage() {

  return (
    <main className=" bg-(--bg-main)">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Footer />
     </main>
  );
}