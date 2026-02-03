import { Heart, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface GiftDay {
  day: number;
  title: string;
  message: string;
  rotation: number;
}

const initialGiftDays: GiftDay[] = [
  { day: 1, title: "Spectacles", message: "Thank you for helping me see the world clearly — but loving you has always been my favorite vision.", rotation: (Math.random() - 0.5) * 6 },
  { day: 2, title: "Bird Whistle", message: "Now even the birds know I'm the luckiest person alive… because I get to call you mine.", rotation: (Math.random() - 0.5) * 6 },
  { day: 3, title: "Hanuman Ji Gada", message: "You gifted me strength — but your love is the real power that protects me every day.", rotation: (Math.random() - 0.5) * 6 },
  { day: 4, title: "Tattoo", message: "Permanent ink has nothing on the permanent mark you've left on my heart.", rotation: (Math.random() - 0.5) * 6 },
  { day: 5, title: "PS5", message: "You level up my life more than any game ever could.", rotation: (Math.random() - 0.5) * 6 },
  { day: 6, title: "Watch", message: "Time is precious… but every second with you is priceless.", rotation: (Math.random() - 0.5) * 6 },
  { day: 7, title: "Baby Passport Photos", message: "From baby faces to forever phases — I love every version of us.", rotation: (Math.random() - 0.5) * 6 },
  { day: 8, title: "Customised Calendar", message: "Now every month has a reminder that my best days are the ones with you.", rotation: (Math.random() - 0.5) * 6 },
  { day: 9, title: "Perfume", message: "If love had a fragrance, it would smell like this… and remind me of you always.", rotation: (Math.random() - 0.5) * 6 },
  { day: 10, title: "Pen", message: "With this pen I can write stories — but my favorite one will always be our story.", rotation: (Math.random() - 0.5) * 6 },
  { day: 11, title: "Photo Puzzle", message: "Piece by piece, you've completed parts of me I didn't even know were missing.", rotation: (Math.random() - 0.5) * 6 },
  { day: 12, title: "Our Journey Song", message: "You turned memories into music — and our love into a melody I'll never stop playing.", rotation: (Math.random() - 0.5) * 6 },
  { day: 13, title: "Table Clock + Secret Message", message: "Every tick says 'I love you'… and every moment proves it.", rotation: (Math.random() - 0.5) * 6 },
  { day: 14, title: "Love Credit Card", message: "Unlimited love, no expiry, and zero interest — best card I've ever owned.", rotation: (Math.random() - 0.5) * 6 },
  { day: 15, title: "Glass Painting", message: "You don't just make art… you make my life more beautiful.", rotation: (Math.random() - 0.5) * 6 },
  { day: 16, title: "Piggy Bank", message: "Let's save coins, dreams, and a lifetime of memories together.", rotation: (Math.random() - 0.5) * 6 },
  { day: 17, title: "Globe", message: "The whole world feels small when I'm with you… because you are my world.", rotation: (Math.random() - 0.5) * 6 },
  { day: 18, title: "Coffee Sipper", message: "Every sip will remind me that mornings are better when they start with you.", rotation: (Math.random() - 0.5) * 6 },
  { day: 19, title: "Punch Line Books", message: "You fill my life with the best punchlines — mostly the ones that make me smile.", rotation: (Math.random() - 0.5) * 6 },
  { day: 20, title: "Customised Sipper", message: "Even my water tastes sweeter knowing it's from you.", rotation: (Math.random() - 0.5) * 6 },
  { day: 21, title: "Navy Blue T-Shirt", message: "Wearing this feels like wearing a hug from you.", rotation: (Math.random() - 0.5) * 6 },
  { day: 22, title: "Cream T-Shirt", message: "Soft, warm, and comforting — just like your love.", rotation: (Math.random() - 0.5) * 6 },
  { day: 23, title: "White T-Shirt", message: "Simple, pure, perfect… exactly how I feel about us.", rotation: (Math.random() - 0.5) * 6 },
  { day: 24, title: "DIY Candle", message: "You lit up my life long before this candle ever did.", rotation: (Math.random() - 0.5) * 6 },
  { day: 25, title: "Dream Catcher", message: "You don't just catch my dreams… you help me live them.", rotation: (Math.random() - 0.5) * 6 },
  { day: 26, title: "Religious Book", message: "Faith brought us together, and loving you feels like a blessing every day.", rotation: (Math.random() - 0.5) * 6 },
  { day: 27, title: "48-Min Hourglass", message: "Even when time runs out, my love for you never will.", rotation: (Math.random() - 0.5) * 6 },
  { day: 28, title: "Table Lamp", message: "You are the light in every dark moment of my life.", rotation: (Math.random() - 0.5) * 6 },
  { day: 29, title: "Coffee Sipper", message: "Because one reminder wasn't enough — you make every break sweeter.", rotation: (Math.random() - 0.5) * 6 },
  { day: 30, title: "Heart Crochet", message: "Handmade with love… just like the way you love me.", rotation: (Math.random() - 0.5) * 6 },
  { day: 31, title: "Lily Plant", message: "Like this plant, my love for you will grow more beautiful every day.", rotation: (Math.random() - 0.5) * 6 },
];

const GiftCard = ({ 
  gift, 
  index, 
  onSelect 
}: { 
  gift: GiftDay; 
  index: number;
  onSelect: (gift: GiftDay) => void;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`polaroid-card cursor-pointer transition-all duration-700 hover:shadow-lg hover:scale-105 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ 
        "--rotation": `${gift.rotation}deg`,
        transitionDelay: `${(index % 6) * 100}ms`
      } as React.CSSProperties}
      onClick={() => onSelect(gift)}
    >
      {/* Gift title */}
      <h3 className="font-heading text-sm font-semibold text-primary text-center mb-2 px-2 line-clamp-2">
        {gift.title}
      </h3>

      {/* Message area */}
      <div className="aspect-square bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 rounded-sm mb-4 flex items-center justify-center group overflow-hidden relative p-4">
        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
        <div className="text-center z-10 flex flex-col items-center justify-center h-full">
          <MessageCircle className="w-6 h-6 text-primary/60 mb-2" />
          <span className="text-xs text-muted-foreground/70 font-body line-clamp-4">
            {gift.message}
          </span>
        </div>
      </div>

      {/* Day badge */}
      <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-soft">
        <span className="font-heading text-primary-foreground text-sm font-semibold">
          Day {gift.day}
        </span>
      </div>

      {/* Decorative heart */}
      <Heart 
        className="absolute bottom-3 right-3 w-4 h-4 text-primary/30" 
        fill="currentColor" 
      />
    </div>
  );
};

const ExpandedModal = ({ 
  gift, 
  onClose
}: { 
  gift: GiftDay;
  onClose: () => void;
}) => {
  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="relative max-w-2xl w-full animate-in zoom-in-95 fade-in duration-500 ease-out"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-3 bg-white rounded-full hover:bg-gray-100 hover:scale-110 transition-all duration-300 z-10 shadow-lg hover:shadow-xl"
        >
          <X className="w-6 h-6 text-gray-800" />
        </button>

        {/* Message container */}
        <div className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 rounded-3xl shadow-2xl overflow-hidden p-12 min-h-[500px] flex flex-col justify-center items-center">
          
          {/* Decorative top hearts */}
          <div className="absolute top-8 left-8 opacity-30 animate-in fade-in duration-700 delay-300">
            <Heart className="w-8 h-8 text-primary" fill="currentColor" />
          </div>
          <div className="absolute top-12 right-12 opacity-30 animate-in fade-in duration-700 delay-400">
            <Heart className="w-6 h-6 text-primary" fill="currentColor" />
          </div>

          {/* Day indicator */}
          <div className="absolute top-6 left-6 bg-white rounded-full px-6 py-3 shadow-lg animate-in slide-in-from-left-5 fade-in duration-500 delay-200">
            <span className="font-heading text-xl font-semibold text-primary">Day {gift.day}</span>
          </div>

          {/* Gift title */}
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4 animate-in fade-in duration-500 delay-200">
            {gift.title}
          </h2>

          {/* Message content */}
          <div className="text-center z-10 animate-in fade-in duration-700 delay-300">
            <MessageCircle className="w-16 h-16 text-primary/40 mx-auto mb-6" />
            <p className="font-script text-3xl md:text-4xl text-foreground leading-relaxed">
              {gift.message}
            </p>
          </div>

          {/* Decorative bottom hearts */}
          <div className="absolute bottom-8 left-12 opacity-30 animate-in fade-in duration-700 delay-500">
            <Heart className="w-6 h-6 text-primary" fill="currentColor" />
          </div>
          <div className="absolute bottom-12 right-8 opacity-30 animate-in fade-in duration-700 delay-600">
            <Heart className="w-8 h-8 text-primary" fill="currentColor" />
          </div>
        </div>
      </div>
    </div>
  );
};

const TimelineSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [giftDays, setGiftDays] = useState<GiftDay[]>(initialGiftDays);
  const [selectedGift, setSelectedGift] = useState<GiftDay | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="timeline"
      className="py-20 md:py-32 bg-romantic-gradient relative"
    >
      {/* Section header */}
      <div className="text-center mb-16 px-6">
        <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4 block">
            A Journey of Love
          </span>
          <h2 className="font-script text-4xl md:text-6xl lg:text-7xl text-foreground mb-6">
            The 31 Days of You
          </h2>
          <p className="font-heading text-lg md:text-xl text-muted-foreground italic max-w-2xl mx-auto">
            Each day, a new message. Each word, a piece of your heart.
          </p>
        </div>
      </div>

      {/* Cards grid */}
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
          {giftDays.map((gift, index) => (
            <GiftCard 
              key={gift.day} 
              gift={gift} 
              index={index}
              onSelect={setSelectedGift}
            />
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 opacity-20">
        <Heart className="w-16 h-16 text-primary" fill="currentColor" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20">
        <Heart className="w-20 h-20 text-rose-deep" fill="currentColor" />
      </div>

      {/* Expanded Modal */}
      {selectedGift && (
        <ExpandedModal 
          gift={selectedGift}
          onClose={() => setSelectedGift(null)}
        />
      )}
    </section>
  );
};

export default TimelineSection;
