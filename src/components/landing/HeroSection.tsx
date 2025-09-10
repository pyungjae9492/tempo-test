import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  onCtaClick?: () => void;
  backgroundImage?: string;
}

const HeroSection = ({
  title = "Boost Your Blog's SEO Rankings with AI-Powered Optimization",
  subtitle = "Our enterprise-grade platform helps you create SEO-optimized content that ranks higher, drives more traffic, and converts better than your competitors.",
  ctaText = "Start Your Free Trial",
  onCtaClick = () => console.log("CTA clicked"),
  backgroundImage = "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80",
}: HeroSectionProps) => {
  return (
    <div className="relative w-full h-[700px] bg-gray-900 flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Animated badge */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 text-primary backdrop-blur-sm border border-primary/30 animate-fade-in-up">
            <span className="text-xs font-medium">Enterprise SEO Solution</span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fade-in-up animation-delay-200">
            {title}
          </h1>

          {/* Subheading */}
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 animate-fade-in-up animation-delay-400">
            {subtitle}
          </p>

          {/* CTA button */}
          <div className="mt-10 animate-fade-in-up animation-delay-600">
            <Button
              onClick={onCtaClick}
              size="lg"
              className="text-base px-8 py-6 h-auto rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              {ctaText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-col items-center animate-fade-in-up animation-delay-800">
            <p className="text-sm text-gray-400 mb-4">
              Trusted by leading companies worldwide
            </p>
            <div className="flex flex-wrap justify-center gap-8 opacity-70">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-8 w-24 bg-gray-500/30 rounded-md backdrop-blur-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </div>
  );
};

export default HeroSection;
