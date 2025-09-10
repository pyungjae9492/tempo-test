import React from "react";
import { User, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface TestimonialProps {
  testimonials?: Array<{
    id: string;
    name: string;
    company: string;
    role: string;
    content: string;
    rating: number;
    avatarUrl?: string;
  }>;
}

const TestimonialCarousel = ({
  testimonials = defaultTestimonials,
}: TestimonialProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-sm">
      <Carousel className="w-full">
        <CarouselContent>
          {testimonials.map((testimonial) => (
            <CarouselItem key={testimonial.id}>
              <div className="flex flex-col items-center p-6 h-full">
                <div className="mb-4">
                  {testimonial.avatarUrl ? (
                    <img
                      src={testimonial.avatarUrl}
                      alt={`${testimonial.name}'s avatar`}
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-8 h-8 text-primary/60" />
                    </div>
                  )}
                </div>

                <div className="flex mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>

                <blockquote className="text-center mb-4 text-gray-700 italic">
                  "{testimonial.content}"
                </blockquote>

                <div className="text-center">
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-4 lg:-left-6" />
        <CarouselNext className="-right-4 lg:-right-6" />
      </Carousel>
    </div>
  );
};

const defaultTestimonials = [
  {
    id: "1",
    name: "Sarah Johnson",
    company: "TechGrowth Inc.",
    role: "Marketing Director",
    content:
      "This SEO platform transformed our content strategy. We've seen a 156% increase in organic traffic within just 3 months of implementation.",
    rating: 5,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
  },
  {
    id: "2",
    name: "Michael Chen",
    company: "Startup Ventures",
    role: "CEO",
    content:
      "As a startup founder, I needed an SEO solution that was both powerful and easy to use. This platform delivered exactly that, helping us compete with much larger companies.",
    rating: 4,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    company: "Global Media Group",
    role: "Content Strategist",
    content:
      "The keyword research tools and content optimization features have completely changed how we approach content creation. Our team is more efficient and our results are better than ever.",
    rating: 5,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
  },
  {
    id: "4",
    name: "David Wilson",
    company: "E-commerce Solutions",
    role: "Digital Marketing Manager",
    content:
      "We've tried numerous SEO platforms over the years, but none have provided the comprehensive analytics and actionable insights that this one does. It's been a game-changer for our online store.",
    rating: 5,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
  },
];

export default TestimonialCarousel;
