import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TechMarquee } from "@/components/tech-marquee";
import { Services } from "@/components/services";
import { Specialities } from "@/components/specialities";
import { Integrations } from "@/components/integrations";
import { Process } from "@/components/process";
import { Engagements } from "@/components/engagements";
import { Principles } from "@/components/principles";
import { CtaBanner } from "@/components/cta-banner";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { AnimatedBackground } from "@/components/anime/background";
import { ScrollProgress } from "@/components/anime/scroll-progress";

export default function Home() {
  return (
    <ClickSpark
      sparkColor={["#0b0b0b", "#ff5b1f", "#2e3bf5"]}
      sparkSize={12}
      sparkRadius={28}
      sparkCount={10}
      sparkWidth={3}
      duration={450}
      className="flex flex-1 flex-col"
    >
      <AnimatedBackground />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechMarquee />
        <Services />
        <Specialities />
        <Integrations />
        <Process />
        <Engagements />
        <Principles />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </ClickSpark>
  );
}
