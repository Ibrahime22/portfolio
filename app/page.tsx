import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { LangueProvider } from "@/lib/langue";

const Separateur = () => <div className="h-px bg-ink/10 max-w-4xl mx-auto" />;

export default function Home() {
  return (
    <LangueProvider>
      <Navbar />
      <main>
        <Hero />
        <Separateur />
        <About />
        <Separateur />
        <Experience />
        <Separateur />
        <Projects />
        <Separateur />
        <Skills />
        <Separateur />
        <Certifications />
        <Separateur />
        <Education />
        <Separateur />
        <Contact />
      </main>
      <Footer />
    </LangueProvider>
  );
}
