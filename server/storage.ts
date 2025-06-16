import { 
  users, 
  contactSubmissions,
  galleryProjects,
  testimonials,
  type User, 
  type InsertUser,
  type ContactSubmission,
  type InsertContactSubmission,
  type GalleryProject,
  type InsertGalleryProject,
  type Testimonial,
  type InsertTestimonial
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  
  getGalleryProjects(): Promise<GalleryProject[]>;
  getGalleryProjectsByCategory(category: string): Promise<GalleryProject[]>;
  createGalleryProject(project: InsertGalleryProject): Promise<GalleryProject>;
  
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [contactSubmission] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    return contactSubmission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db
      .select()
      .from(contactSubmissions)
      .orderBy((table) => table.createdAt);
  }

  async getGalleryProjects(): Promise<GalleryProject[]> {
    return await db
      .select()
      .from(galleryProjects)
      .orderBy((table) => table.createdAt);
  }

  async getGalleryProjectsByCategory(category: string): Promise<GalleryProject[]> {
    return await db
      .select()
      .from(galleryProjects)
      .where(eq(galleryProjects.category, category))
      .orderBy((table) => table.createdAt);
  }

  async createGalleryProject(project: InsertGalleryProject): Promise<GalleryProject> {
    const [galleryProject] = await db
      .insert(galleryProjects)
      .values(project)
      .returning();
    return galleryProject;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials).where(eq(testimonials.isActive, true)).orderBy(testimonials.createdAt);
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db
      .insert(testimonials)
      .values(testimonial)
      .returning();
    return newTestimonial;
  }
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private galleryProjects: Map<number, GalleryProject>;
  private testimonials: Map<number, Testimonial>;
  private currentUserId: number;
  private currentContactId: number;
  private currentGalleryId: number;
  private currentTestimonialId: number;

  constructor() {
    this.users = new Map();
    this.contactSubmissions = new Map();
    this.galleryProjects = new Map();
    this.testimonials = new Map();
    this.currentUserId = 1;
    this.currentContactId = 1;
    this.currentGalleryId = 1;
    this.currentTestimonialId = 1;
    
    // Seed some initial gallery projects
    this.seedGalleryProjects();
    this.seedTestimonials();
  }

  private seedGalleryProjects() {
    const projects: InsertGalleryProject[] = [
      {
        title: "Kitchen Cabinet Repair & Refinishing",
        description: "Complete cabinet door repair, sanding, and professional refinishing with new hardware installation.",
        category: "repairs",
        beforeImageUrl: "/images/IMG_0384_1749272789870.jpeg",
        afterImageUrl: "/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg"
      },
      {
        title: "Bathroom Fixture Installation",
        description: "Professional bathroom fixture installation with tile work and finishing touches.",
        category: "installation",
        beforeImageUrl: "/images/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg",
        afterImageUrl: "/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg"
      }
    ];

    projects.forEach(project => {
      this.createGalleryProject(project);
    });
  }

  private seedTestimonials() {
    const testimonialData: InsertTestimonial[] = [
      {
        clientName: "Sarah Johnson",
        clientLocation: "Minneapolis, MN",
        testimonialText: "Mosaic Services transformed our outdated kitchen cabinets into something beautiful. The attention to detail was incredible and they finished ahead of schedule. Highly recommend!",
        rating: 5,
        projectType: "Kitchen Cabinet Refinishing",
        isActive: true
      },
      {
        clientName: "Mike Rodriguez",
        clientLocation: "St. Paul, MN",
        testimonialText: "Professional, reliable, and affordable. They fixed our bathroom fixtures and the quality of work exceeded our expectations. Will definitely call them again.",
        rating: 5,
        projectType: "Bathroom Fixture Installation",
        isActive: true
      },
      {
        clientName: "Jennifer Chen",
        clientLocation: "Bloomington, MN",
        testimonialText: "Fast response time and excellent craftsmanship. They repaired our drywall damage and you can't even tell there was ever an issue. Great value for the price.",
        rating: 5,
        projectType: "Drywall Repair",
        isActive: true
      },
      {
        clientName: "Robert Thompson",
        clientLocation: "Eden Prairie, MN",
        testimonialText: "I've used several handyman services over the years, but Mosaic Services is by far the best. They're honest, skilled, and take pride in their work.",
        rating: 5,
        projectType: "General Repairs",
        isActive: true
      }
    ];

    testimonialData.forEach(testimonial => {
      const id = this.currentTestimonialId++;
      const newTestimonial: Testimonial = {
        ...testimonial,
        id,
        clientLocation: testimonial.clientLocation || null,
        projectType: testimonial.projectType || null,
        isActive: testimonial.isActive ?? true,
        createdAt: new Date()
      };
      this.testimonials.set(id, newTestimonial);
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

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values())
      .filter(t => t.isActive)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const id = this.currentTestimonialId++;
    const newTestimonial: Testimonial = {
      ...testimonial,
      id,
      clientLocation: testimonial.clientLocation || null,
      projectType: testimonial.projectType || null,
      isActive: testimonial.isActive ?? true,
      createdAt: new Date()
    };
    this.testimonials.set(id, newTestimonial);
    return newTestimonial;
  }
}

export const storage = new DatabaseStorage();
