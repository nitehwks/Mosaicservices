import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Testimonial } from "@shared/schema";

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const { data: testimonials = [], isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
    refetchOnWindowFocus: false,
  });

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying || testimonials.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${
              i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="bg-stone-100/25 backdrop-blur-sm py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-stone-200 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-stone-200 rounded w-1/2 mx-auto mb-8"></div>
              <div className="h-32 bg-stone-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!testimonials.length) {
    return null;
  }

  return (
    <section className="bg-stone-100/25 backdrop-blur-sm py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-800 max-w-2xl mx-auto">
            Real feedback from satisfied customers who trust Mosaic Services for their home improvement needs.
          </p>
        </div>

        <div className="relative">
          {/* Main Testimonial Display */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <Card className="mx-auto max-w-4xl shadow-lg border-0 bg-gradient-to-br from-blue-50 to-white">
                    <CardContent className="p-8 lg:p-12">
                      <div className="text-center">
                        {/* Quote Icon */}
                        <Quote className="h-12 w-12 text-blue-600 mx-auto mb-6 opacity-20" />
                        
                        {/* Rating */}
                        <div className="flex justify-center mb-6">
                          {renderStars(testimonial.rating)}
                        </div>

                        {/* Testimonial Text */}
                        <blockquote className="text-xl lg:text-2xl text-gray-800 leading-relaxed mb-8 font-medium">
                          "{testimonial.testimonialText}"
                        </blockquote>

                        {/* Client Info */}
                        <div className="border-t border-gray-200 pt-6">
                          <div className="text-lg font-semibold text-gray-900 mb-1">
                            {testimonial.clientName}
                          </div>
                          {testimonial.clientLocation && (
                            <div className="text-gray-800 mb-2">
                              {testimonial.clientLocation}
                            </div>
                          )}
                          {testimonial.projectType && (
                            <div className="text-sm text-blue-600 font-medium">
                              {testimonial.projectType}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          {testimonials.length > 1 && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-stone-200/80 backdrop-blur-sm border-stone-300 hover:bg-stone-300 z-10"
                onClick={goToPrevious}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-stone-200/80 backdrop-blur-sm border-stone-300 hover:bg-stone-300 z-10"
                onClick={goToNext}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {/* Dots Navigation */}
          {testimonials.length > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentIndex 
                      ? "bg-blue-600" 
                      : "bg-stone-300 hover:bg-stone-400"
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Auto-play indicator */}
          {testimonials.length > 1 && (
            <div className="text-center mt-4">
              <button
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              >
                {isAutoPlaying ? "Pause auto-play" : "Resume auto-play"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}