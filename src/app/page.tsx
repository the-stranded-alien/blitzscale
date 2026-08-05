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

export default function Home() {
  return (
    <>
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
    </>
  );
}
