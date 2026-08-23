import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import EducationTimeline from "@/components/EducationTimeline";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-5xl px-5">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <ExperienceTimeline />
        <EducationTimeline />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
