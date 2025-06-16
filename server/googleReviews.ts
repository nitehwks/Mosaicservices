import { Testimonial, InsertTestimonial } from "@shared/schema";
import { storage } from "./storage";

interface GoogleReview {
  author_name: string;
  author_url?: string;
  language: string;
  profile_photo_url: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
}

interface GooglePlacesResponse {
  result: {
    reviews: GoogleReview[];
    rating: number;
    user_ratings_total: number;
  };
  status: string;
}

export class GoogleReviewsService {
  private placeId = "ChIJKxjxuaNJskwRAGDTIDEQ6BA"; // Extracted from Google Maps URL
  private apiKey: string | undefined;

  constructor() {
    this.apiKey = process.env.GOOGLE_PLACES_API_KEY;
  }

  async fetchReviews(): Promise<GoogleReview[]> {
    if (!this.apiKey) {
      console.log('Google Places API key not configured - skipping review fetch');
      return [];
    }

    try {
      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${this.placeId}&fields=reviews,rating,user_ratings_total&key=${this.apiKey}`;
      
      const response = await fetch(url);
      const data: GooglePlacesResponse = await response.json();

      if (data.status !== 'OK') {
        console.error('Google Places API error:', data.status);
        return [];
      }

      return data.result.reviews || [];
    } catch (error) {
      console.error('Error fetching Google reviews:', error);
      return [];
    }
  }

  async syncReviewsToDatabase(): Promise<void> {
    try {
      const reviews = await this.fetchReviews();
      const existingTestimonials = await storage.getTestimonials();
      
      // Get Google review texts to avoid duplicates
      const existingGoogleReviews = existingTestimonials
        .filter(t => t.projectType === 'Google Review')
        .map(t => t.testimonialText);

      for (const review of reviews) {
        // Skip if review already exists or rating is too low
        if (review.rating < 4 || existingGoogleReviews.includes(review.text)) {
          continue;
        }

        // Convert Google review to testimonial format
        const testimonial: InsertTestimonial = {
          clientName: review.author_name,
          clientLocation: null, // Google doesn't provide location in reviews
          testimonialText: review.text,
          rating: review.rating,
          projectType: 'Google Review',
          isActive: true
        };

        await storage.createTestimonial(testimonial);
        console.log(`Added Google review from ${review.author_name}`);
      }
    } catch (error) {
      console.error('Error syncing Google reviews:', error);
    }
  }

  // Parse the place ID from the Google Maps URL provided
  static extractPlaceIdFromUrl(url: string): string | null {
    try {
      // Handle different Google Maps URL formats
      const placeIdMatch = url.match(/place_id=([^&]+)/);
      if (placeIdMatch) {
        return placeIdMatch[1];
      }

      // Handle shortened URLs and other formats
      const urlObj = new URL(url);
      if (urlObj.pathname.includes('/place/')) {
        // Extract place ID from various Google Maps URL formats
        const pathParts = urlObj.pathname.split('/');
        const placeIndex = pathParts.indexOf('place');
        if (placeIndex !== -1 && pathParts[placeIndex + 1]) {
          return pathParts[placeIndex + 1];
        }
      }

      return null;
    } catch (error) {
      console.error('Error parsing Google Maps URL:', error);
      return null;
    }
  }
}

export const googleReviewsService = new GoogleReviewsService();