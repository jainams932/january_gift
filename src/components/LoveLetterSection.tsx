import { Heart, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const LoveLetterSection = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const lines = [
    "You didn't give me presents.",
    "You gave me 31 reminders that I'm loved, seen, and chosen.",
    "Every. Single. Day."
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-24 md:py-40 bg-cream relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      {/* Decorative quote marks */}
      <Quote 
        className={`absolute top-16 left-8 md:left-16 w-16 h-16 md:w-24 md:h-24 text-primary/10 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      />
      <Quote 
        className={`absolute bottom-16 right-8 md:right-16 w-16 h-16 md:w-24 md:h-24 text-primary/10 rotate-180 transition-all duration-1000 delay-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated lines */}
          {lines.map((line, index) => (
            <p
              key={index}
              className={`font-script text-2xl md:text-4xl lg:text-5xl text-foreground leading-relaxed mb-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 300}ms` }}
            >
              {index === 2 ? (
                <span className="text-gradient-gold font-semibold">{line}</span>
              ) : (
                line
              )}
            </p>
          ))}

          {/* Heart divider */}
          <div 
            className={`flex justify-center items-center gap-4 mt-12 transition-all duration-1000 delay-1000 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
          >
            <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <Heart className="w-6 h-6 text-primary animate-heart-beat" fill="currentColor" />
            <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
