import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-gradient-to-b from-peach/30 to-cream text-center">
      <div className="container mx-auto px-6">
        {/* Signature */}
        <p className="font-script text-2xl md:text-3xl text-foreground mb-4">
          Made with love, just for you
        </p>
        
        {/* Hearts */}
        <div className="flex justify-center gap-2 mb-6">
          <Heart className="w-4 h-4 text-primary/60" fill="currentColor" />
          <Heart className="w-5 h-5 text-primary" fill="currentColor" />
          <Heart className="w-4 h-4 text-primary/60" fill="currentColor" />
        </div>

        {/* Date */}
        <p className="font-body text-sm text-muted-foreground">
          January 2026 — A month I'll never forget
        </p>
      </div>
    </footer>
  );
};

export default Footer;
