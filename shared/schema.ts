import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const resumeAnalyses = pgTable("resume_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileName: text("file_name").notNull(),
  personalInfo: jsonb("personal_info").notNull(),
  skills: jsonb("skills").notNull(),
  workExperience: jsonb("work_experience").notNull(),
  education: jsonb("education"),
  projects: jsonb("projects"),
  certifications: jsonb("certifications"),
  overallRating: numeric("overall_rating", { precision: 3, scale: 1 }).notNull(),
  feedback: jsonb("feedback").notNull(),
  upskillingSkills: jsonb("upskilling_skills").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertResumeAnalysisSchema = createInsertSchema(resumeAnalyses).omit({
  id: true,
  createdAt: true,
});

// Analysis response schema for Gemini
export const analysisResponseSchema = z.object({
  personalInfo: z.object({
    name: z.string(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    linkedin: z.string().optional(),
    portfolio: z.string().optional(),
  }),
  skills: z.object({
    technical: z.array(z.string()),
    soft: z.array(z.string()),
  }),
  workExperience: z.array(z.object({
    jobTitle: z.string(),
    company: z.string(),
    duration: z.string(),
    description: z.string(),
  })),
  education: z.array(z.object({
    degree: z.string(),
    institution: z.string(),
    year: z.string().optional(),
  })).optional(),
  projects: z.array(z.object({
    name: z.string(),
    description: z.string(),
    technologies: z.array(z.string()).optional(),
  })).optional(),
  certifications: z.array(z.string()).optional(),
  overallRating: z.number().min(1).max(10),
  feedback: z.object({
    improvementAreas: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })),
    strengths: z.array(z.string()),
  }),
  upskillingSkills: z.array(z.object({
    name: z.string(),
    category: z.string(),
    priority: z.enum(["High", "Medium", "Low"]),
    description: z.string().optional(),
  })),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertResumeAnalysis = z.infer<typeof insertResumeAnalysisSchema>;
export type ResumeAnalysis = typeof resumeAnalyses.$inferSelect;
export type AnalysisResponse = z.infer<typeof analysisResponseSchema>;
