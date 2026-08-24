import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyDifferent from "@/components/WhyDifferent";
import ChallengeGrid from "@/components/ChallengeGrid";
import Solutions from "@/components/Solutions";
import Stats from "@/components/Stats";
import CaseStudies from "@/components/CaseStudies";
import TalentNetwork from "@/components/TalentNetwork";
import OpenSource from "@/components/OpenSource";
import SpeakIT from "@/components/SpeakIT";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyDifferent />
      <ChallengeGrid />
      <Solutions />
      <Stats />
      <CaseStudies />
      <TalentNetwork />
      <OpenSource />
      <SpeakIT />

      <section className="border-t border-border px-6 py-28 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Got a problem?
          </h2>
          <p className="mt-2 font-display text-4xl font-semibold tracking-tight text-lime sm:text-5xl">
            Good.
          </p>
          <p className="mt-4 text-lg text-ink-muted">
            Let&apos;s build something. Tell us what you&apos;re trying to
            achieve.
          </p>
          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Start a Conversation
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <p className="mt-6 text-sm text-ink-faint">
            Small business. Growing business. Enterprise. Startup. Student
            project. Crazy idea. <span className="text-ink-muted">We&apos;re interested.</span>
          </p>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}
