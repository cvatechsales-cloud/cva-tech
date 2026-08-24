import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyDifferent from "@/components/WhyDifferent";
import ChallengeGrid from "@/components/ChallengeGrid";
import Solutions from "@/components/Solutions";
import Possibilities from "@/components/Possibilities";
import TalentNetwork from "@/components/TalentNetwork";
import OpenSource from "@/components/OpenSource";
import SpeakIT from "@/components/SpeakIT";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyDifferent />
      <ChallengeGrid />
      <Solutions />
      <Possibilities />
      <TalentNetwork />
      <OpenSource />
      <SpeakIT />
      <FinalCTA />
      <Footer />
      <ContactModal />
    </main>
  );
}
