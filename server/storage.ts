import { type User, type InsertUser, type HealthReport, type InsertHealthReport, type LoginData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Health reports methods
  createHealthReport(report: InsertHealthReport): Promise<HealthReport>;
  getUserHealthReports(userId: string): Promise<HealthReport[]>;
  getHealthReport(id: string): Promise<HealthReport | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private healthReports: Map<string, HealthReport>;

  constructor() {
    this.users = new Map();
    this.healthReports = new Map();
    
    // Add some sample data for demonstration
    this.seedData();
  }

  private async seedData() {
    // Create a sample user
    const sampleUser: User = {
      id: "sample-user-1",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+91 98765 43210",
      password: "password123", // In real app, this would be hashed
      createdAt: new Date(),
    };
    this.users.set(sampleUser.id, sampleUser);

    // Create sample health reports
    const sampleReports: HealthReport[] = [
      {
        id: "report-1",
        userId: sampleUser.id,
        type: "eye",
        title: "Comprehensive Eye Screening",
        description: "Vision clarity, retinal scan, and eye pressure analysis",
        riskLevel: "low",
        findings: { visionClarity: "20/20", retinalHealth: "normal", eyePressure: "normal" },
        recommendations: "Regular checkups every 6 months",
        fileUrl: null,
        createdAt: new Date(Date.now() - 86400000), // 1 day ago
      },
      {
        id: "report-2",
        userId: sampleUser.id,
        type: "posture",
        title: "Posture & Spine Analysis",
        description: "Full body posture assessment and spinal alignment check",
        riskLevel: "medium",
        findings: { spinalAlignment: "slight forward head", shoulderLevel: "uneven" },
        recommendations: "Ergonomic workspace setup, stretching exercises",
        fileUrl: null,
        createdAt: new Date(Date.now() - 172800000), // 2 days ago
      },
      {
        id: "report-3",
        userId: sampleUser.id,
        type: "skin",
        title: "Dermatological Skin Scan",
        description: "AI-powered skin analysis for moles, lesions, and abnormalities",
        riskLevel: "high",
        findings: { molesDetected: 3, suspiciousLesions: 1, skinHealth: "requires attention" },
        recommendations: "Consult dermatologist within 48 hours",
        fileUrl: null,
        createdAt: new Date(Date.now() - 259200000), // 3 days ago
      },
      {
        id: "report-4",
        userId: sampleUser.id,
        type: "mental",
        title: "Mental Health Assessment",
        description: "Voice analysis and questionnaire-based mental wellness evaluation",
        riskLevel: "low",
        findings: { stressLevel: "low", anxietyIndicators: "minimal", moodStability: "good" },
        recommendations: "Continue current wellness practices",
        fileUrl: null,
        createdAt: new Date(Date.now() - 345600000), // 4 days ago
      },
    ];

    sampleReports.forEach(report => {
      this.healthReports.set(report.id, report);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      phone: insertUser.phone || null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async createHealthReport(insertReport: InsertHealthReport): Promise<HealthReport> {
    const id = randomUUID();
    const report: HealthReport = {
      ...insertReport,
      id,
      description: insertReport.description || null,
      recommendations: insertReport.recommendations || null,
      fileUrl: insertReport.fileUrl || null,
      findings: insertReport.findings || null,
      createdAt: new Date(),
    };
    this.healthReports.set(id, report);
    return report;
  }

  async getUserHealthReports(userId: string): Promise<HealthReport[]> {
    return Array.from(this.healthReports.values())
      .filter(report => report.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getHealthReport(id: string): Promise<HealthReport | undefined> {
    return this.healthReports.get(id);
  }
}

export const storage = new MemStorage();
