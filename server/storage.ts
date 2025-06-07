import { 
  users, 
  contactSubmissions,
  galleryProjects,
  type User, 
  type InsertUser,
  type ContactSubmission,
  type InsertContactSubmission,
  type GalleryProject,
  type InsertGalleryProject
} from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  
  getGalleryProjects(): Promise<GalleryProject[]>;
  getGalleryProjectsByCategory(category: string): Promise<GalleryProject[]>;
  createGalleryProject(project: InsertGalleryProject): Promise<GalleryProject>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private galleryProjects: Map<number, GalleryProject>;
  private currentUserId: number;
  private currentContactId: number;
  private currentGalleryId: number;

  constructor() {
    this.users = new Map();
    this.contactSubmissions = new Map();
    this.galleryProjects = new Map();
    this.currentUserId = 1;
    this.currentContactId = 1;
    this.currentGalleryId = 1;
    
    // Seed some initial gallery projects
    this.seedGalleryProjects();
  }

  private seedGalleryProjects() {
    const projects: InsertGalleryProject[] = [
      {
        title: "Modern Kitchen Makeover",
        description: "Complete kitchen renovation with custom cabinetry, quartz countertops, and stainless steel appliances.",
        category: "kitchen",
        beforeImageUrl: "https://pixabay.com/get/g03f6dcc060c1332699236d2af03e643b20058e99184fc0a85e2d9fa1b709d43141435da2d410cfb731f75a0fe0f7f79d6a609a872568de2b9f17e2ae89be4ca2_1280.jpg",
        afterImageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      },
      {
        title: "Open Concept Kitchen",
        description: "Opened up the space with island seating, modern lighting, and premium finishes throughout.",
        category: "kitchen",
        beforeImageUrl: "https://images.unsplash.com/photo-1565182999561-18d7dc61c393?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://pixabay.com/get/g401e74582bc72e0040b053badc4ce7f1ef0ad2d6d2ae95326a2cf8d61a9492d695fe66c37f3434a77a35df218ac1e8aeb167bf5d1c98cdd87615beb142698c43_1280.jpg"
      },
      {
        title: "Luxury Master Bath",
        description: "Spa-inspired retreat with walk-in shower, freestanding tub, and premium tile work.",
        category: "bathroom",
        beforeImageUrl: "https://pixabay.com/get/g45be5b77243c68fffa61d00957ef9eb8ec3cf41dc6fe8ac77bbdbea6c07398ab716f18e09c3194cb9e0455b7d3a650442a6a015a55ee4483381e76b472dd1dfb_1280.jpg",
        afterImageUrl: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      },
      {
        title: "Compact Bathroom Redesign",
        description: "Maximized space with smart storage solutions and contemporary design elements.",
        category: "bathroom",
        beforeImageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        title: "Complete Home Makeover",
        description: "Full exterior and interior renovation including new roofing, siding, windows, and complete interior remodel.",
        category: "whole-home",
        beforeImageUrl: "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        title: "Modern Home Addition",
        description: "Added second story and completely redesigned the interior with open floor plan and contemporary finishes.",
        category: "whole-home",
        beforeImageUrl: "https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      }
    ];

    projects.forEach(project => {
      this.createGalleryProject(project);
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = this.currentContactId++;
    const contactSubmission: ContactSubmission = {
      ...submission,
      id,
      createdAt: new Date()
    };
    this.contactSubmissions.set(id, contactSubmission);
    return contactSubmission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getGalleryProjects(): Promise<GalleryProject[]> {
    return Array.from(this.galleryProjects.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getGalleryProjectsByCategory(category: string): Promise<GalleryProject[]> {
    return Array.from(this.galleryProjects.values())
      .filter(project => project.category === category)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createGalleryProject(project: InsertGalleryProject): Promise<GalleryProject> {
    const id = this.currentGalleryId++;
    const galleryProject: GalleryProject = {
      ...project,
      id,
      createdAt: new Date()
    };
    this.galleryProjects.set(id, galleryProject);
    return galleryProject;
  }
}

export const storage = new MemStorage();
