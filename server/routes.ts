import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, loginSchema, insertHealthReportSchema, contactSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }

      // In a real app, hash the password here
      const user = await storage.createUser(userData);
      
      // Don't send password back
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const loginData = loginSchema.parse(req.body);
      
      const user = await storage.getUserByEmail(loginData.email);
      if (!user || user.password !== loginData.password) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Don't send password back
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Health reports routes
  app.get("/api/reports/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const reports = await storage.getUserHealthReports(userId);
      res.json(reports);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reports" });
    }
  });

  app.get("/api/reports/detail/:reportId", async (req, res) => {
    try {
      const { reportId } = req.params;
      const report = await storage.getHealthReport(reportId);
      
      if (!report) {
        return res.status(404).json({ message: "Report not found" });
      }
      
      res.json(report);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch report" });
    }
  });

  app.post("/api/reports", async (req, res) => {
    try {
      const reportData = insertHealthReportSchema.parse(req.body);
      const report = await storage.createHealthReport(reportData);
      res.json(report);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid report data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create report" });
    }
  });

  // AI Analysis simulation endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      const { type, data, userId } = req.body;
      
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock analysis results based on type
      let analysisResult;
      
      switch (type) {
        case 'eye':
          analysisResult = {
            riskLevel: 'low',
            findings: { visionClarity: '20/20', retinalHealth: 'normal', eyePressure: 'normal' },
            recommendations: 'Regular checkups every 6 months. Continue current eye care routine.',
          };
          break;
        case 'posture':
          analysisResult = {
            riskLevel: 'medium',
            findings: { spinalAlignment: 'slight forward head posture', shoulderLevel: 'minor asymmetry' },
            recommendations: 'Ergonomic workspace setup, daily stretching exercises, consider physiotherapy consultation.',
          };
          break;
        case 'skin':
          analysisResult = {
            riskLevel: Math.random() > 0.7 ? 'high' : 'low',
            findings: { molesDetected: Math.floor(Math.random() * 5), skinTexture: 'normal', pigmentation: 'even' },
            recommendations: 'Monitor any changes in moles. Use sunscreen daily. Consider dermatologist consultation if concerns persist.',
          };
          break;
        case 'mental':
          analysisResult = {
            riskLevel: 'low',
            findings: { stressLevel: 'low', anxietyIndicators: 'minimal', moodStability: 'stable' },
            recommendations: 'Continue current stress management practices. Regular exercise and meditation recommended.',
          };
          break;
        default:
          analysisResult = {
            riskLevel: 'medium',
            findings: { generalHealth: 'good' },
            recommendations: 'Maintain healthy lifestyle habits.',
          };
      }

      // Create and store the health report
      const reportData = {
        userId,
        type,
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} Analysis`,
        description: `AI-powered ${type} health assessment`,
        riskLevel: analysisResult.riskLevel,
        findings: analysisResult.findings,
        recommendations: analysisResult.recommendations,
        fileUrl: null,
      };

      const report = await storage.createHealthReport(reportData);
      res.json({ analysis: analysisResult, report });
    } catch (error) {
      res.status(500).json({ message: "Analysis failed" });
    }
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = contactSchema.parse(req.body);
      
      // In a real app, this would send an email or store in database
      console.log("Contact form submission:", contactData);
      
      res.json({ message: "Message sent successfully. We'll get back to you soon!" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid contact data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
