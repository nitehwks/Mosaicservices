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
        title: "Drywall Repair and Painting",
        description: "Professional drywall repair with seamless patching and matching paint finish.",
        category: "repairs",
        beforeImageUrl: "@assets/IMG_0384_1749272789870.jpeg",
        afterImageUrl: "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg"
      },
      {
        title: "Interior Paint Refresh",
        description: "Complete interior painting with premium paint and professional finish.",
        category: "painting",
        beforeImageUrl: "@assets/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg",
        afterImageUrl: "@assets/IMG_0384_1749272789870.jpeg"
      },
      {
        title: "Flooring Installation",
        description: "Professional flooring installation with precise cuts and seamless transitions.",
        category: "flooring",
        beforeImageUrl: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        title: "Kitchen Cabinet Installation",
        description: "Custom cabinet installation with precise measurements and professional hardware mounting.",
        category: "installation",
        beforeImageUrl: "https://images.unsplash.com/photo-1565182999561-18d7dc61c393?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      },
      {
        title: "Bathroom Remodel",
        description: "Complete bathroom renovation with modern fixtures and professional tile work.",
        category: "remodeling",
        beforeImageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      },
      {
        title: "Fan and Fixture Installation",
        description: "Professional ceiling fan installation with proper electrical connections and balancing.",
        category: "installation",
        beforeImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        afterImageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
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
      service: submission.service || null,
      budget: submission.budget || null,
      message: submission.message || null,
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
