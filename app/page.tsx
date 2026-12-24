import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="h-px bg-ink/10 max-w-4xl mx-auto" />
        <About />
        <div className="h-px bg-ink/10 max-w-4xl mx-auto" />
        <Skills />
        <div className="h-px bg-ink/10 max-w-4xl mx-auto" />
        <Projects />
        <div className="h-px bg-ink/10 max-w-4xl mx-auto" />
        <Education />
        <div className="h-px bg-ink/10 max-w-4xl mx-auto" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
