import express, { type Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertGalleryProjectSchema, insertTestimonialSchema } from "@shared/schema";
import { googleReviewsService } from "./googleReviews";
import { z } from "zod";

// Configure multer for file uploads
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage_config = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage_config,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'video') {
      if (file.mimetype.startsWith('video/')) {
        cb(null, true);
      } else {
        cb(new Error('Only video files are allowed for video uploads'));
      }
    } else {
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed'));
      }
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve uploaded files statically
  app.use('/uploads', express.static(uploadsDir));
  app.use('/attached_assets', express.static(path.join(process.cwd(), 'attached_assets')));
  
  // Redirect root domain to coming soon (handled by client-side routing)
  // The Vite dev server will handle serving the React app
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.json({ success: true, submission });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  // Get all contact submissions (for admin use)
  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve contact submissions" 
      });
    }
  });

  // Get all gallery projects
  app.get("/api/gallery", async (req, res) => {
    try {
      const category = req.query.category as string;
      let projects;
      
      if (category && category !== 'all') {
        projects = await storage.getGalleryProjectsByCategory(category);
      } else {
        projects = await storage.getGalleryProjects();
      }
      
      res.json(projects);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve gallery projects" 
      });
    }
  });

  // Add new gallery project
  app.post("/api/gallery", async (req, res) => {
    try {
      const validatedData = insertGalleryProjectSchema.parse(req.body);
      const project = await storage.createGalleryProject(validatedData);
      res.json({ success: true, project });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid project data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to create gallery project" 
        });
      }
    }
  });

  // Admin file upload endpoint
  app.post("/api/admin/upload-project", upload.fields([
    { name: 'beforeImage', maxCount: 1 },
    { name: 'afterImage', maxCount: 1 },
    { name: 'video', maxCount: 1 }
  ]), async (req, res) => {
    try {
      const { title, description, category } = req.body;
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };

      if (!title || !description || !category) {
        return res.status(400).json({
          success: false,
          message: "Title, description, and category are required"
        });
      }

      if (!files.beforeImage || !files.afterImage) {
        return res.status(400).json({
          success: false,
          message: "Both before and after images are required"
        });
      }

      const beforeImageUrl = `/uploads/${files.beforeImage[0].filename}`;
      const afterImageUrl = `/uploads/${files.afterImage[0].filename}`;

      const projectData = {
        title,
        description,
        category,
        beforeImageUrl,
        afterImageUrl
      };

      const project = await storage.createGalleryProject(projectData);
      
      res.json({ 
        success: true, 
        project,
        message: "Project uploaded successfully"
      });
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({
        success: false,
        message: "Failed to upload project"
      });
    }
  });

  // Get all testimonials
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve testimonials" 
      });
    }
  });

  // Add new testimonial
  app.post("/api/testimonials", async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.parse(req.body);
      const testimonial = await storage.createTestimonial(validatedData);
      res.json({ success: true, testimonial });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid testimonial data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to create testimonial" 
        });
      }
    }
  });

  // Sync Google Reviews endpoint
  app.post("/api/admin/sync-reviews", async (req, res) => {
    try {
      await googleReviewsService.syncReviewsToDatabase();
      res.json({ 
        success: true, 
        message: "Google reviews synced successfully" 
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to sync Google reviews" 
      });
    }
  });

  const httpServer = createServer(app);
  
  // Set up periodic Google Reviews sync (every 24 hours)
  setInterval(async () => {
    try {
      await googleReviewsService.syncReviewsToDatabase();
      console.log('Automatic Google reviews sync completed');
    } catch (error) {
      console.error('Automatic Google reviews sync failed:', error);
    }
  }, 24 * 60 * 60 * 1000); // 24 hours

  return httpServer;
}
