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
import { insertContactSubmissionSchema, insertTestimonialSchema } from "@shared/schema";
import { Phone, Mail, MapPin, Clock, CheckCircle, AlertTriangle } from "lucide-react";

const formSchema = insertContactSubmissionSchema.extend({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
});

type FormData = z.infer<typeof formSchema>;

const testimonialSchema = insertTestimonialSchema.extend({
  clientName: z.string().min(1, "Name is required"),
  clientLocation: z.string().min(1, "Location is required"),
  testimonialText: z.string().min(10, "Please provide a detailed testimonial"),
  rating: z.number().min(1).max(5),
  projectType: z.string().min(1, "Project type is required"),
});

type TestimonialData = z.infer<typeof testimonialSchema>;

export default function ContactPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"contact" | "testimonial">("contact");

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
    },
  });

  const testimonialForm = useForm<TestimonialData>({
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

  const contactMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Thank you for your interest!",
        description: "We will contact you within 24 hours to schedule your free quote.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error submitting form",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-stone-100/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Get Your Free Quote</h1>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            Need handyman services or home repairs? Contact Mosaic Services LLC today for a free quote and consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-stone-50 shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-dark-slate mb-6">Request Your Free Quote</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-dark-slate">First Name *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              className="bg-stone-50 border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-dark-slate">Last Name *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              className="bg-stone-50 border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-dark-slate">Email Address *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            {...field}
                            className="bg-stone-50 border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-dark-slate">Phone Number *</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            {...field}
                            className="bg-stone-50 border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-dark-slate">Service Interest</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                          <FormControl>
                            <SelectTrigger className="bg-stone-50 border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="repairs">General Repairs & Maintenance</SelectItem>
                            <SelectItem value="painting">Painting & Flooring</SelectItem>
                            <SelectItem value="installation">Installation Services</SelectItem>
                            <SelectItem value="remodeling">Kitchen/Bathroom Remodeling</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-dark-slate">Estimated Budget</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                          <FormControl>
                            <SelectTrigger className="bg-stone-50 border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary">
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="under-25k">Under $25,000</SelectItem>
                            <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                            <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                            <SelectItem value="100k-plus">$100,000+</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-dark-slate">Project Details</FormLabel>
                        <FormControl>
                          <Textarea
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            name={field.name}
                            ref={field.ref}
                            value={field.value || ""}
                            rows={4}
                            placeholder="Tell us about your project..."
                            className="bg-stone-50 border-stone-300 focus:ring-2 focus:ring-stone-600 focus:border-stone-600 resize-none"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={contactMutation.isPending}
                    className="w-full bg-primary hover:bg-blue-700 text-white py-4 text-lg font-semibold"
                  >
                    {contactMutation.isPending ? "Submitting..." : "Get My Free Quote"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Business Info */}
            <Card className="bg-stone-50 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold text-dark-slate mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                      <Phone className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-dark-slate">Phone</p>
                      <a href="tel:(612) 501-4158" className="text-primary hover:text-blue-700 transition-colors">
                        (612) 501-4158
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                      <Mail className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-dark-slate">Email</p>
                      <a
                        href="mailto:nate@mosaicservicesllc.com"
                        className="text-primary hover:text-blue-700 transition-colors"
                      >
                        nate@mosaicservicesllc.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                      <MapPin className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-dark-slate">Service Area</p>
                      <p className="text-secondary">Greater Metro Area</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                      <Clock className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-dark-slate">Business Hours</p>
                      <p className="text-secondary">
                        Mon: 7AM-6PM<br />
                        Tue: 7AM-4:30PM<br />
                        Wed: 7AM-6:30PM<br />
                        Thu: 7AM-5PM<br />
                        Fri: 7AM-4:30PM<br />
                        Sat: 8AM-12PM<br />
                        Sun: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Why Choose Us */}
            <Card className="bg-accent text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">Why Choose Mosaic Services LLC?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="mr-3 h-5 w-5 text-white" />
                    15+ years of experience
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-3 h-5 w-5 text-white" />
                    Licensed and fully insured
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-3 h-5 w-5 text-white" />
                    Free estimates and consultations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-3 h-5 w-5 text-white" />
                    Satisfaction guaranteed
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-3 h-5 w-5 text-white" />
                    Local family-owned business
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-red-50 border border-red-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-3">
                  <AlertTriangle className="text-red-500 h-6 w-6 mr-3" />
                  <h3 className="text-lg font-semibold text-red-800">Emergency Services</h3>
                </div>
                <p className="text-red-700 mb-3">
                  Need immediate assistance with water damage or structural issues?
                </p>
                <Button asChild className="bg-red-500 hover:bg-red-600 text-white">
                  <a href="tel:(612) 501-4158">
                    <Phone className="mr-2 h-4 w-4" />
                    Emergency: (612) 501-4158
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
