import React from "react";
import { Card, CardContent } from "../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

interface SocialProofSectionProps {
  clientLogos?: {
    id: string;
    name: string;
    logo: string;
    caseStudyUrl: string;
  }[];
  testimonials?: {
    id: string;
    text: string;
    author: string;
    position: string;
    company: string;
    avatar?: string;
  }[];
}

const SocialProofSection = ({
  clientLogos = [
    {
      id: "1",
      name: "TechCorp",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=TC",
      caseStudyUrl: "#techcorp-case-study",
    },
    {
      id: "2",
      name: "Global Media",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=GM",
      caseStudyUrl: "#globalmedia-case-study",
    },
    {
      id: "3",
      name: "Startup Inc",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=SI",
      caseStudyUrl: "#startup-case-study",
    },
    {
      id: "4",
      name: "Enterprise Solutions",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=ES",
      caseStudyUrl: "#enterprise-case-study",
    },
    {
      id: "5",
      name: "Digital Agency",
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=DA",
      caseStudyUrl: "#agency-case-study",
    },
  ],
  testimonials = [
    {
      id: "1",
      text: "This SEO platform transformed our content strategy. We've seen a 150% increase in organic traffic within just 3 months of implementation.",
      author: "Sarah Johnson",
      position: "Marketing Director",
      company: "TechCorp",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    },
    {
      id: "2",
      text: "The keyword optimization tools helped us identify untapped opportunities that our competitors missed. Our conversion rate has improved by 35%.",
      author: "Michael Chen",
      position: "SEO Specialist",
      company: "Global Media",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    },
    {
      id: "3",
      text: "As a startup, we needed affordable SEO solutions that deliver results. This platform exceeded our expectations with its intuitive interface and powerful analytics.",
      author: "Jessica Rivera",
      position: "Founder & CEO",
      company: "Startup Inc",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    },
  ],
}: SocialProofSectionProps) => {
  return (
    <section className="w-full py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-2">
            Trusted by Industry Leaders
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Join hundreds of companies using our platform to dominate search
            rankings and drive organic growth
          </p>
        </div>

        {/* Client Logos */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-16">
          {clientLogos.map((client) => (
            <a
              key={client.id}
              href={client.caseStudyUrl}
              className="group relative flex items-center justify-center h-20 w-40 grayscale hover:grayscale-0 transition-all duration-300"
              aria-label={`${client.name} case study`}
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                className="max-h-12 max-w-full object-contain"
              />
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-md transition-opacity duration-300"></div>
            </a>
          ))}
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id}>
                  <Card className="border-none shadow-sm bg-white">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center text-center">
                        <div className="mb-6">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="36"
                            height="36"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-primary/40"
                          >
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                          </svg>
                        </div>
                        <p className="text-lg mb-6">{testimonial.text}</p>
                        <div className="flex items-center">
                          {testimonial.avatar && (
                            <div className="mr-4">
                              <img
                                src={testimonial.avatar}
                                alt={testimonial.author}
                                className="h-12 w-12 rounded-full object-cover"
                              />
                            </div>
                          )}
                          <div className="text-left">
                            <h4 className="font-semibold">
                              {testimonial.author}
                            </h4>
                            <p className="text-sm text-slate-600">
                              {testimonial.position}, {testimonial.company}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-4">
              <CarouselPrevious className="relative static" />
              <CarouselNext className="relative static" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
