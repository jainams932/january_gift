import { Heart, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FinalSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-24 md:py-40 bg-gradient-to-b from-secondary/30 via-cream to-peach/30 relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Background sparkles */}
      {isRevealed && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <Sparkles
              key={i}
              className="absolute text-gold animate-sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                width: 10 + Math.random() * 10,
                height: 10 + Math.random() * 10,
              }}
            />
          ))}
        </div>
      )}

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main text - always visible after scroll */}
          <h2 
            className={`font-script text-3xl md:text-5xl lg:text-6xl text-foreground leading-relaxed mb-12 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            If January was this beautiful,
            <span className="block mt-4 text-gradient-gold">imagine forever with you.</span>
          </h2>

          {/* Button - before reveal */}
          {!isRevealed && (
            <button
              onClick={() => setIsRevealed(true)}
              className={`btn-gold animate-pulse-glow inline-flex items-center gap-3 group transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span className="font-heading">Click for My Forever Answer</span>
              <Sparkles className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
            </button>
          )}

          {/* Revealed message */}
          {isRevealed && (
            <div className="animate-scale-in">
              {/* Glowing card */}
              <div className="bg-card/90 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-glow border border-primary/20 max-w-3xl mx-auto">
                {/* Heart decoration */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <Heart 
                      className="w-16 h-16 text-primary animate-heart-beat" 
                      fill="currentColor" 
                    />
                    <div className="absolute inset-0 blur-xl bg-primary/30 rounded-full" />
                  </div>
                </div>

                {/* Message */}
                <p className="font-script text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed mb-8">
                  Thank you for loving me in ways I don't even know how to ask for.
                </p>
                <p className="font-heading text-lg md:text-xl text-muted-foreground italic mb-8">
                  I promise to love you louder, softer, and deeper — every day.
                </p>

                {/* Signature */}
                <div className="border-t border-primary/20 pt-8 mt-8">
                  <p className="font-script text-2xl md:text-3xl text-gradient-gold">
                    Forever Yours
                  </p>
                  <div className="flex justify-center gap-2 mt-4">
                    <Heart className="w-4 h-4 text-primary" fill="currentColor" />
                    <Heart className="w-5 h-5 text-rose-deep" fill="currentColor" />
                    <Heart className="w-4 h-4 text-primary" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Continue scroll hint */}
              <p className="mt-12 font-body text-sm text-muted-foreground animate-fade-up animation-delay-1000">
                This is just the beginning of our story...
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FinalSection;
