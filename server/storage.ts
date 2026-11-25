import { db } from "./db";
import { sql } from "drizzle-orm";
import {
  inquiries,
  leads,
  type InsertInquiry,
  type InquiryResponse,
  type InsertLead,
  type Lead,
} from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse>;
  getInquiries(): Promise<InquiryResponse[]>;
  createLead(lead: InsertLead): Promise<Lead>;
  checkHealth(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse> {
    const [created] = await db.insert(inquiries).values(inquiry).returning();
    return created;
  }

  async getInquiries(): Promise<InquiryResponse[]> {
    return await db.select().from(inquiries);
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const [created] = await db.insert(leads).values(lead).returning();
    return created;
  }

  async checkHealth(): Promise<void> {
    await db.execute(sql`select 1`);
  }
}

export const storage = new DatabaseStorage();
