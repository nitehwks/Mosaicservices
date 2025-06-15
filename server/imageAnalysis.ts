// Image analysis utilities for determining before/after status
// This would use AI vision if API key is available

export interface ImageAnalysisResult {
  isBeforeImage: boolean;
  confidence: number;
  description: string;
}

export function analyzeImageForBeforeAfter(imagePath: string): ImageAnalysisResult {
  // For now, we'll use filename patterns and manual categorization
  // This can be enhanced with AI vision when API key is provided
  
  const filename = imagePath.toLowerCase();
  
  // Check for common "before" indicators
  if (filename.includes('before') || filename.includes('old') || filename.includes('original')) {
    return {
      isBeforeImage: true,
      confidence: 0.9,
      description: "Identified as before image based on filename"
    };
  }
  
  // Check for common "after" indicators
  if (filename.includes('after') || filename.includes('new') || filename.includes('completed') || filename.includes('finished')) {
    return {
      isBeforeImage: false,
      confidence: 0.9,
      description: "Identified as after image based on filename"
    };
  }
  
  // Default categorization based on file creation order or manual assignment
  return {
    isBeforeImage: false, // Default to after if unclear
    confidence: 0.3,
    description: "Manual categorization required"
  };
}

export const projectImages = [
  {
    id: 1,
    title: "Kitchen Cabinet Repair",
    beforeImage: "@assets/IMG_0384_1749272789870.jpeg",
    afterImage: "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg",
    category: "repairs",
    description: "Complete cabinet door repair and refinishing project"
  },
  {
    id: 2,
    title: "Bathroom Fixture Installation", 
    beforeImage: "@assets/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg",
    afterImage: "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg",
    category: "installation",
    description: "Professional fixture installation and finishing work"
  }
];