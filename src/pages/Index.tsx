import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import QualitiesSection from "@/components/QualitiesSection";
import FinalSection from "@/components/FinalSection";
import Footer from "@/components/Footer";

const Index = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const scrollToTimeline = () => {
    const timelineElement = document.getElementById("timeline");
    if (timelineElement) {
      timelineElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="bg-background overflow-x-hidden">
      {/* Hero / Landing Screen */}
      <HeroSection onOpenClick={scrollToTimeline} />

      {/* The 31 Days Timeline */}
      <div ref={timelineRef}>
        <TimelineSection />
      </div>

      {/* Emotional Love Letter */}
      <LoveLetterSection />

      {/* Her Qualities Section */}
      <QualitiesSection />

      {/* Final Surprise */}
      <FinalSection />

      {/* Footer */}
      <Footer />
    </main>
  );
};

export default Index;
