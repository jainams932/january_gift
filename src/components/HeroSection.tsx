import { Heart } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import FloatingHearts from "./FloatingHearts";
import SparkleEffect from "./SparkleEffect";

interface HeroSectionProps {
  onOpenClick: () => void;
}

const HeroSection = ({ onOpenClick }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Floating elements */}
      <FloatingHearts />
      <SparkleEffect />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Decorative hearts */}
        <div className="flex justify-center gap-3 mb-8 opacity-0 animate-fade-up">
          <Heart className="w-5 h-5 text-primary animate-heart-beat" fill="currentColor" />
          <Heart className="w-6 h-6 text-rose-deep animate-heart-beat animation-delay-200" fill="currentColor" />
          <Heart className="w-5 h-5 text-primary animate-heart-beat animation-delay-500" fill="currentColor" />
        </div>

        {/* Main headline */}
        <h1 className="font-script text-5xl md:text-7xl lg:text-8xl text-foreground mb-6 opacity-0 animate-fade-up animation-delay-200 leading-tight">
          31 Days. 31 Gifts.
          <span className="block mt-2 text-gradient-gold">One Heart Completely Yours.</span>
        </h1>

        {/* Subtitle */}
        <p className="font-heading text-xl md:text-2xl lg:text-3xl text-muted-foreground italic mb-12 opacity-0 animate-fade-up animation-delay-500 max-w-2xl mx-auto leading-relaxed">
          "You didn't just celebrate my birthday. You turned a month into a love story."
        </p>

        {/* CTA Button */}
        <button
          onClick={onOpenClick}
          className="btn-romantic opacity-0 animate-fade-up animation-delay-700 animate-pulse-glow inline-flex items-center gap-3 group"
        >
          <Heart className="w-5 h-5 group-hover:animate-heart-beat transition-transform" fill="currentColor" />
          <span className="font-heading">Open Your Thank You</span>
          <Heart className="w-5 h-5 group-hover:animate-heart-beat transition-transform" fill="currentColor" />
        </button>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-up animation-delay-1000">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary/50 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
