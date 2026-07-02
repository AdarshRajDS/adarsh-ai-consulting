import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Services } from "@/components/Services";
import { AssessmentSection } from "@/components/AssessmentSection";
import { Approach } from "@/components/Approach";
import { CaseStudies } from "@/components/CaseStudies";
import { About } from "@/components/About";
import { LeadMagnet } from "@/components/LeadMagnet";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Services />
        <AssessmentSection />
        <Approach />
        <CaseStudies />
        <About />
        <LeadMagnet />
        <FAQ />
        <CTASection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
