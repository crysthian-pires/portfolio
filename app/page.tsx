import Header from "@/components/Header";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import EducationTimeline from "@/components/EducationTimeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-100">
      <Header />
      <div className="pt-40">
        <ExperienceTimeline />
        <EducationTimeline />
        <Contact />
      </div>
    </main>
  );
}
