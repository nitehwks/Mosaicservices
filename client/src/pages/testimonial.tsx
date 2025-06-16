import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertTestimonialSchema } from "@shared/schema";
import { Star, CheckCircle } from "lucide-react";

const testimonialSchema = insertTestimonialSchema.extend({
  clientName: z.string().min(1, "Name is required"),
  clientLocation: z.string().min(1, "Location is required"),
  testimonialText: z.string().min(10, "Please provide a detailed testimonial"),
  rating: z.number().min(1).max(5),
  projectType: z.string().min(1, "Project type is required"),
});

type TestimonialData = z.infer<typeof testimonialSchema>;

export default function TestimonialPage() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<TestimonialData>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      clientName: "",
      clientLocation: "",
      testimonialText: "",
      rating: 5,
      projectType: "",
      isActive: true,
    },
  });

  const testimonialMutation = useMutation({
    mutationFn: async (data: TestimonialData) => {
      return apiRequest("POST", "/api/testimonials", data);
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "Thank you for your testimonial!",
        description: "Your review has been submitted and will be published after approval.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Submission failed",
        description: "Please try again or contact us directly.",
      });
    },
  });

  const onSubmit = (data: TestimonialData) => {
    testimonialMutation.mutate(data);
  };

  const StarRating = ({ value, onChange }: { value: number; onChange: (rating: number) => void }) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`text-2xl transition-colors ${
              star <= value ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            <Star className="w-6 h-6 fill-current" />
          </button>
        ))}
      </div>
    );
  };

  if (submitted) {
    return (
      <section className="relative py-20">
        <div className="absolute inset-0 bg-stone-100/20"></div>
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-green-50 rounded-lg p-8 border border-green-200">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-green-800 mb-4">Thank You!</h1>
            <p className="text-green-700 text-lg mb-6">
              Your testimonial has been submitted successfully. We appreciate you taking the time to share your experience with Mosaic Services LLC.
            </p>
            <Button 
              onClick={() => setSubmitted(false)} 
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Submit Another Review
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-stone-100/20"></div>
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Share Your Experience</h1>
          <p className="text-xl text-secondary">
            We'd love to hear about your experience with Mosaic Services LLC. Your feedback helps us improve and helps other customers make informed decisions.
          </p>
        </div>

        <Card className="bg-stone-50/80 backdrop-blur-sm shadow-xl">
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="clientName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John Smith" 
                            {...field} 
                            className="bg-white/80"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="clientLocation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Minneapolis, MN" 
                            {...field} 
                            className="bg-white/80"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="projectType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type of Project *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/80">
                            <SelectValue placeholder="Select the type of work we completed" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="General Repairs">General Repairs</SelectItem>
                          <SelectItem value="Painting">Painting</SelectItem>
                          <SelectItem value="Flooring">Flooring</SelectItem>
                          <SelectItem value="Installation">Installation</SelectItem>
                          <SelectItem value="Remodeling">Remodeling</SelectItem>
                          <SelectItem value="Emergency Repair">Emergency Repair</SelectItem>
                          <SelectItem value="Multiple Services">Multiple Services</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Overall Rating *</FormLabel>
                      <FormControl>
                        <div className="py-2">
                          <StarRating 
                            value={field.value} 
                            onChange={field.onChange} 
                          />
                          <p className="text-sm text-secondary mt-2">
                            {field.value === 5 && "Excellent - Exceeded expectations"}
                            {field.value === 4 && "Very Good - Met expectations"}
                            {field.value === 3 && "Good - Satisfactory service"}
                            {field.value === 2 && "Fair - Some issues"}
                            {field.value === 1 && "Poor - Needs improvement"}
                          </p>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="testimonialText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Experience *</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={6}
                          placeholder="Please describe your experience with Mosaic Services LLC. What work was done? How was the quality, timeliness, and professionalism? Would you recommend us to others?"
                          className="bg-white/80"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={testimonialMutation.isPending}
                    className="w-full bg-primary hover:bg-blue-700 text-white py-3 text-lg"
                  >
                    {testimonialMutation.isPending ? "Submitting..." : "Submit Testimonial"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-sm text-secondary">
            Your testimonial will be reviewed before being published on our website. We respect your privacy and will only use your name and location as provided.
          </p>
        </div>
      </div>
    </section>
  );
}