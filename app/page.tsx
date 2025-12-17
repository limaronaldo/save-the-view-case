"use client";

import HeroSlide from "@/components/HeroSlide";
import ExecutiveSummarySlide from "@/components/ExecutiveSummarySlide";
import ResultsSlide from "@/components/ResultsSlide";
import ChallengeSlide from "@/components/ChallengeSlide";
import DevelopmentSlide from "@/components/DevelopmentSlide";
import VistaCarouselSlide from "@/components/VistaCarouselSlide";
import SolutionSlide from "@/components/SolutionSlide";
import PartnersSlide from "@/components/PartnersSlide";
import EventSlide from "@/components/EventSlide";
import JourneySlide from "@/components/JourneySlide";
import ExperienceSlide from "@/components/ExperienceSlide";
import ROISlide from "@/components/ROISlide";
import DifferentialSlide from "@/components/DifferentialSlide";
import TestimonialsSlide from "@/components/TestimonialsSlide";
import NextStepsSlide from "@/components/NextStepsSlide";
import ClosingSlide from "@/components/ClosingSlide";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 to-gold-600 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Slide 1: Hero */}
      <section className="snap-start min-h-screen lg:h-screen">
        <HeroSlide />
      </section>

      {/* Slide 2: Executive Summary */}
      <section className="snap-start min-h-screen lg:h-screen">
        <ExecutiveSummarySlide />
      </section>

      {/* Slide 3: Results */}
      <section className="snap-start min-h-screen lg:h-screen">
        <ResultsSlide />
      </section>

      {/* Slide 4: Challenge */}
      <section className="snap-start min-h-screen lg:h-screen">
        <ChallengeSlide />
      </section>

      {/* Slide 5: Development */}
      <section className="snap-start min-h-screen lg:h-screen">
        <DevelopmentSlide />
      </section>

      {/* Slide 6: Vista Carousel */}
      <section className="snap-start min-h-screen lg:h-screen">
        <VistaCarouselSlide />
      </section>

      {/* Slide 7: Solution */}
      <section className="snap-start min-h-screen lg:h-screen">
        <SolutionSlide />
      </section>

      {/* Slide 8: Partners */}
      <section className="snap-start min-h-screen lg:h-screen">
        <PartnersSlide />
      </section>

      {/* Slide 9: Event */}
      <section className="snap-start min-h-screen lg:h-screen">
        <EventSlide />
      </section>

      {/* Slide 10: Journey */}
      <section className="snap-start min-h-screen lg:h-screen">
        <JourneySlide />
      </section>

      {/* Slide 11: Experience */}
      <section className="snap-start min-h-screen lg:h-screen">
        <ExperienceSlide />
      </section>

      {/* Slide 12: ROI */}
      <section className="snap-start min-h-screen lg:h-screen">
        <ROISlide />
      </section>

      {/* Slide 13: Differential */}
      <section className="snap-start min-h-screen lg:h-screen">
        <DifferentialSlide />
      </section>

      {/* Slide 14: Testimonials */}
      <section className="snap-start min-h-screen lg:h-screen">
        <TestimonialsSlide />
      </section>

      {/* Slide 15: Next Steps */}
      <section className="snap-start min-h-screen lg:h-screen">
        <NextStepsSlide />
      </section>

      {/* Slide 16: Closing */}
      <section className="snap-start min-h-screen lg:h-screen">
        <ClosingSlide />
      </section>
    </main>
  );
}
