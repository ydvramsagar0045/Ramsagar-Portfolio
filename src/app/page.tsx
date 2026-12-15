import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { AboutStats } from "@/components/AboutStats";
import { SkillsBento } from "@/components/SkillsBento";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { FooterCta } from "@/components/FooterCta";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <AboutStats />
        <SkillsBento />
        <Process />
        <Faq />
      </main>
      <FooterCta />
    </div>
  );
}
