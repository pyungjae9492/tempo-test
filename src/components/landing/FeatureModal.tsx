import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { ExternalLink } from "lucide-react";

interface FeatureModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  feature?: {
    id: string;
    title: string;
    description: string;
    benefits: string[];
    imageUrl: string;
  };
}

const FeatureModal = ({
  isOpen = false,
  onClose = () => {},
  feature = {
    id: "1",
    title: "Advanced SEO Analytics",
    description:
      "Comprehensive analytics dashboard that tracks your content's SEO performance in real-time with actionable insights.",
    benefits: [
      "Real-time keyword ranking tracking",
      "Competitor analysis and benchmarking",
      "Content optimization suggestions",
      "Search traffic forecasting",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
}: FeatureModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-white max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            {feature.title}
          </DialogTitle>
          <DialogDescription className="text-gray-600 mt-2">
            {feature.description}
          </DialogDescription>
        </DialogHeader>

        <div className="my-6">
          <img
            src={feature.imageUrl}
            alt={feature.title}
            className="w-full h-auto rounded-lg object-cover shadow-md"
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Key Benefits</h3>
          <ul className="space-y-2">
            {feature.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <svg
                    className="h-3 w-3 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-gray-700">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 bg-gray-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900">
            Ready to optimize your content?
          </h4>
          <p className="text-sm text-gray-600 mt-1">
            Start using our advanced SEO tools today and see the difference in
            your search rankings.
          </p>
        </div>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button className="ml-2 bg-blue-600 hover:bg-blue-700">
            Get Started
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FeatureModal;
