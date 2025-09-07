import { resumeAnalyses, type ResumeAnalysis, type InsertResumeAnalysis, type User, type InsertUser } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Resume analysis methods
  createResumeAnalysis(analysis: InsertResumeAnalysis): Promise<ResumeAnalysis>;
  getAllResumeAnalyses(): Promise<ResumeAnalysis[]>;
  getResumeAnalysis(id: string): Promise<ResumeAnalysis | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(resumeAnalyses).where(eq(resumeAnalyses.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    // Not implemented for this use case
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Not implemented for this use case
    throw new Error("Not implemented");
  }

  async createResumeAnalysis(analysis: InsertResumeAnalysis): Promise<ResumeAnalysis> {
    const [created] = await db
      .insert(resumeAnalyses)
      .values(analysis)
      .returning();
    return created;
  }

  async getAllResumeAnalyses(): Promise<ResumeAnalysis[]> {
    return await db
      .select()
      .from(resumeAnalyses)
      .orderBy(desc(resumeAnalyses.createdAt));
  }

  async getResumeAnalysis(id: string): Promise<ResumeAnalysis | undefined> {
    const [analysis] = await db
      .select()
      .from(resumeAnalyses)
      .where(eq(resumeAnalyses.id, id));
    return analysis || undefined;
  }
}

export const storage = new DatabaseStorage();
