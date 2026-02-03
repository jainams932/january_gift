import { Heart, Sparkles, Clock, Layers, Infinity, Hand } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Quality {
  icon: React.ElementType;
  title: string;
  description: string;
}

const qualities: Quality[] = [
  {
    icon: Heart,
    title: "Your Thoughtfulness",
    description: "Every gift showed you truly see me — my dreams, my quirks, my heart."
  },
  {
    icon: Sparkles,
    title: "Your Effort",
    description: "You planned, wrapped, and surprised me for 31 days straight."
  },
  {
    icon: Clock,
    title: "Your Patience",
    description: "You waited for the perfect moments to make each day special."
  },
  {
    icon: Layers,
    title: "Your Consistency",
    description: "Not once did you miss a day. Not once did you give up."
  },
  {
    icon: Infinity,
    title: "Your Love",
    description: "Behind every gift was a love so deep, words will never capture it."
  }
];

const QualityCard = ({ quality, index }: { quality: Quality; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = quality.icon;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-soft hover:shadow-glow transition-all duration-700 cursor-pointer hover:-translate-y-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Icon */}
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-primary group-hover:text-rose-deep transition-colors" />
      </div>

      {/* Title */}
      <h3 className="font-heading text-xl md:text-2xl text-foreground mb-3">
        {quality.title}
      </h3>

      {/* Description */}
      <p className="font-body text-muted-foreground leading-relaxed">
        {quality.description}
      </p>
    </div>
  );
};

const QualitiesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 md:py-32 bg-gradient-to-b from-cream to-secondary/30 relative"
    >
      {/* Section header */}
      <div className="text-center mb-16 px-6">
        <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4 block">
            What Truly Matters
          </span>
          <h2 className="font-script text-4xl md:text-6xl lg:text-7xl text-foreground mb-6">
            Behind Every Gift Was You
          </h2>
          <p className="font-heading text-lg md:text-xl text-muted-foreground italic max-w-2xl mx-auto">
            It was never about the presents. It was always about the person giving them.
          </p>
        </div>
      </div>

      {/* Cards grid */}
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {qualities.map((quality, index) => (
            <QualityCard key={quality.title} quality={quality} index={index} />
          ))}
        </div>
      </div>

      {/* Floating decorations */}
      <Hand className="absolute bottom-10 left-10 w-12 h-12 text-primary/10 rotate-12" />
    </section>
  );
};

export default QualitiesSection;
