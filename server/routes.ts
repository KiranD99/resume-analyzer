import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import path from "path";
import { extractTextFromPDF } from "./services/pdfParser";
import { analyzeResumeText } from "./services/gemini";
import { insertResumeAnalysisSchema } from "@shared/schema";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Upload and analyze resume
  app.post("/api/analyze", upload.single('resume'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // Extract text from PDF
      const extractedText = await extractTextFromPDF(req.file.path);
      
      // Analyze with Gemini
      const analysisResult = await analyzeResumeText(extractedText);
      
      // Prepare data for database
      const analysisData = {
        fileName: req.file.originalname,
        personalInfo: analysisResult.personalInfo,
        skills: analysisResult.skills,
        workExperience: analysisResult.workExperience,
        education: analysisResult.education || [],
        projects: analysisResult.projects || [],
        certifications: analysisResult.certifications || [],
        overallRating: analysisResult.overallRating.toString(),
        feedback: analysisResult.feedback,
        upskillingSkills: analysisResult.upskillingSkills,
      };
      
      // Validate and save to database
      const validatedData = insertResumeAnalysisSchema.parse(analysisData);
      const savedAnalysis = await storage.createResumeAnalysis(validatedData);
      
      // Clean up uploaded file
      try {
        const fs = await import('fs');
        fs.unlinkSync(req.file.path);
      } catch (cleanupError) {
        console.warn("Failed to clean up uploaded file:", cleanupError);
      }
      
      res.json({
        success: true,
        analysis: {
          id: savedAnalysis.id,
          ...analysisResult,
          createdAt: savedAnalysis.createdAt,
        }
      });
      
    } catch (error) {
      console.error("Analysis error:", error);
      
      // Clean up file on error
      if (req.file) {
        try {
          const fs = await import('fs');
          fs.unlinkSync(req.file.path);
        } catch (cleanupError) {
          console.warn("Failed to clean up uploaded file:", cleanupError);
        }
      }
      
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Analysis failed" 
      });
    }
  });

  // Get all resume analyses
  app.get("/api/analyses", async (req, res) => {
    try {
      const analyses = await storage.getAllResumeAnalyses();
      res.json(analyses);
    } catch (error) {
      console.error("Failed to fetch analyses:", error);
      res.status(500).json({ 
        message: "Failed to fetch analysis history" 
      });
    }
  });

  // Get specific resume analysis
  app.get("/api/analyses/:id", async (req, res) => {
    try {
      const analysis = await storage.getResumeAnalysis(req.params.id);
      
      if (!analysis) {
        return res.status(404).json({ message: "Analysis not found" });
      }
      
      res.json(analysis);
    } catch (error) {
      console.error("Failed to fetch analysis:", error);
      res.status(500).json({ 
        message: "Failed to fetch analysis details" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
