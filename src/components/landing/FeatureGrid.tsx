import React from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import { Search, BarChart3, Globe, Zap } from "lucide-react";

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: {
    benefits: string[];
    imageUrl: string;
  };
}

const defaultFeatures: FeatureProps[] = [
  {
    icon: <Search className="h-10 w-10 text-primary" />,
    title: "Keyword Optimization",
    description:
      "Discover high-performing keywords that drive organic traffic to your blog content.",
    details: {
      benefits: [
        "AI-powered keyword research tool",
        "Competitor keyword analysis",
        "Long-tail keyword suggestions",
        "Keyword difficulty scoring",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    },
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-primary" />,
    title: "Content Analytics",
    description:
      "Track your SEO performance with comprehensive analytics and actionable insights.",
    details: {
      benefits: [
        "Real-time SEO performance tracking",
        "Custom reporting dashboards",
        "Conversion tracking",
        "Content engagement metrics",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    },
  },
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: "Backlink Builder",
    description:
      "Identify and secure high-quality backlinks to boost your domain authority.",
    details: {
      benefits: [
        "Backlink opportunity finder",
        "Domain authority checker",
        "Competitor backlink analysis",
        "Outreach template library",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1432888622747-4eb9a8f5a07a?w=800&q=80",
    },
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: "SEO Automation",
    description:
      "Automate routine SEO tasks and focus on creating exceptional content.",
    details: {
      benefits: [
        "Scheduled content audits",
        "Automated meta tag optimization",
        "XML sitemap generation",
        "Broken link detection",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    },
  },
];

interface FeatureModalProps {
  title: string;
  description: string;
  benefits: string[];
  imageUrl: string;
}

// Inline FeatureModal component
const FeatureModal = ({
  title = "Feature Title",
  description = "Feature description goes here",
  benefits = ["Benefit 1", "Benefit 2", "Benefit 3"],
  imageUrl = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
}: FeatureModalProps) => {
  return (
    <div className="p-6 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-2xl font-bold mb-3">{title}</h3>
          <p className="text-gray-600 mb-4">{description}</p>
          <h4 className="font-semibold text-lg mb-2">Key Benefits:</h4>
          <ul className="space-y-2">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <Button className="mt-6">Get Started</Button>
        </div>
        <div className="rounded-lg overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

const Feature = ({ feature }: { feature: FeatureProps }) => {
  return (
    <Card className="h-full bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6 flex flex-col items-center text-center h-full">
        <div className="mb-4 p-3 bg-primary/10 rounded-full">
          {feature.icon}
        </div>
        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
        <p className="text-gray-600 mb-4 flex-grow">{feature.description}</p>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="mt-auto">
              Learn More
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] p-0">
            <FeatureModal
              title={feature.title}
              description={feature.description}
              benefits={feature.details.benefits}
              imageUrl={feature.details.imageUrl}
            />
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

interface FeatureGridProps {
  features?: FeatureProps[];
  title?: string;
  subtitle?: string;
}

const FeatureGrid = ({
  features = defaultFeatures,
  title = "Powerful SEO Tools for Enterprise Blogs",
  subtitle = "Our platform offers cutting-edge SEO tools designed specifically for enterprise blogging needs.",
}: FeatureGridProps) => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Feature key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
