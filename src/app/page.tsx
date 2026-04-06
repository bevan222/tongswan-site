import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import PainPoints from "@/components/sections/PainPoints";
import SolutionOverview from "@/components/sections/SolutionOverview";
import AgentTeam from "@/components/sections/AgentTeam";
import Features from "@/components/sections/Features";
import Comparison from "@/components/sections/Comparison";
import HowItWorks from "@/components/sections/HowItWorks";
import TrustSecurity from "@/components/sections/TrustSecurity";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <PainPoints />
      <SolutionOverview />
      <AgentTeam />
      <Features />
      <Comparison />
      <HowItWorks />
      <TrustSecurity />
      <Contact />
      <Footer />
    </main>
  );
}
