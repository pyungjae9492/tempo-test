import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle } from "lucide-react";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  company: z.string().min(1, {
    message: "Company name is required.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

interface LeadCaptureFormProps {
  onSubmit?: (values: FormValues) => void;
  isSubmitted?: boolean;
}

export default function LeadCaptureForm({
  onSubmit = () => {},
  isSubmitted = false,
}: LeadCaptureFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
    },
  });

  const handleSubmit = (values: FormValues) => {
    onSubmit(values);
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-md mx-auto p-6 rounded-lg shadow-md bg-white">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <CheckCircle className="h-16 w-16 text-green-500" />
          <h3 className="text-2xl font-bold">Thank You!</h3>
          <p className="text-gray-600">
            We've received your information and will be in touch shortly with
            more details about how our SEO tools can help your business grow.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-6 rounded-lg shadow-md bg-white">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold mb-2">Get Started Today</h3>
        <p className="text-gray-600">
          Fill out the form below to learn how our SEO tools can boost your
          online visibility.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input
                    placeholder="john@example.com"
                    type="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Name</FormLabel>
                <FormControl>
                  <Input placeholder="Acme Inc." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormDescription className="text-xs text-center">
            By submitting this form, you agree to our privacy policy and terms
            of service.
          </FormDescription>

          <Button type="submit" className="w-full py-6">
            Get Your Free SEO Analysis
          </Button>
        </form>
      </Form>
    </div>
  );
}
