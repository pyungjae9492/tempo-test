import React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

interface PricingFeature {
  name: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: PricingFeature[];
  isRecommended?: boolean;
  buttonText: string;
}

interface PricingSectionProps {
  title?: string;
  subtitle?: string;
  plans?: PricingPlan[];
}

const PricingSection = ({
  title = "Choose the Right Plan for Your Business",
  subtitle = "All plans include our core SEO optimization features. Upgrade anytime as your needs grow.",
  plans = [
    {
      name: "Starter",
      price: "$49",
      description:
        "Perfect for small blogs and personal websites looking to improve SEO.",
      features: [
        { name: "Basic keyword optimization", included: true },
        { name: "Monthly SEO report", included: true },
        { name: "5 target keywords", included: true },
        { name: "Content suggestions", included: true },
        { name: "Advanced analytics", included: false },
        { name: "Priority support", included: false },
        { name: "Custom integrations", included: false },
      ],
      buttonText: "Get Started",
    },
    {
      name: "Professional",
      price: "$99",
      description:
        "Ideal for growing businesses that need comprehensive SEO tools.",
      features: [
        { name: "Advanced keyword optimization", included: true },
        { name: "Weekly SEO reports", included: true },
        { name: "20 target keywords", included: true },
        { name: "Content suggestions", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Priority support", included: true },
        { name: "Custom integrations", included: false },
      ],
      isRecommended: true,
      buttonText: "Start Free Trial",
    },
    {
      name: "Enterprise",
      price: "$249",
      description:
        "For large organizations requiring maximum SEO performance and customization.",
      features: [
        { name: "Enterprise-grade keyword optimization", included: true },
        { name: "Daily SEO reports", included: true },
        { name: "Unlimited target keywords", included: true },
        { name: "AI content generation", included: true },
        { name: "Advanced analytics dashboard", included: true },
        { name: "24/7 dedicated support", included: true },
        { name: "Custom integrations & API access", included: true },
      ],
      buttonText: "Contact Sales",
    },
  ],
}: PricingSectionProps) => {
  return (
    <section className="py-20 px-4 md:px-8 bg-background w-full">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`flex flex-col h-full ${plan.isRecommended ? "border-primary ring-2 ring-primary relative" : ""}`}
            >
              {plan.isRecommended && (
                <Badge
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1"
                  variant="default"
                >
                  Recommended
                </Badge>
              )}
              <CardHeader className={`${plan.isRecommended ? "pt-8" : "pt-6"}`}>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">/month</span>
                </div>
                <CardDescription className="mt-4">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <div
                        className={`mr-2 mt-1 ${feature.included ? "text-primary" : "text-muted-foreground"}`}
                      >
                        {feature.included ? (
                          <Check size={16} />
                        ) : (
                          <span className="block w-4 h-4 rounded-full border border-muted-foreground"></span>
                        )}
                      </div>
                      <span
                        className={
                          feature.included ? "" : "text-muted-foreground"
                        }
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-6">
                <Button
                  className="w-full"
                  variant={plan.isRecommended ? "default" : "outline"}
                  size="lg"
                >
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Need a custom solution?{" "}
            <Button variant="link" className="p-0 h-auto font-semibold">
              Contact our sales team
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
