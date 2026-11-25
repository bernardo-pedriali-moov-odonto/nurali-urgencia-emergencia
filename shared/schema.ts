import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We'll define a simple schema for contact inquiries just in case they need to be stored
// Although the primary CTA is WhatsApp, having a contact form fallback is often useful.
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  service: text("service"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  whatsapp: text("whatsapp").notNull(),
  treatment: text("treatment").notNull(),
  urgency: text("urgency").notNull().default("routine"),
  originSection: text("origin_section").notNull().default("contact"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({ 
  id: true, 
  createdAt: true 
});

export const insertLeadSchema = createInsertSchema(leads)
  .omit({ id: true, createdAt: true })
  .extend({
    name: z.string().trim().min(2, "Informe seu nome.").max(120),
    whatsapp: z.string().trim().min(8, "Informe um WhatsApp válido.").max(25),
    treatment: z.string().trim().min(1, "Selecione um tratamento.").max(120),
    urgency: z.enum(["routine", "urgent"]),
    originSection: z.string().trim().min(1).max(80),
  });

export const createLeadRequestSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(120),
  whatsapp: z
    .string()
    .trim()
    .min(10, "Informe um WhatsApp válido.")
    .max(25)
    .regex(/^[0-9+()\-\s]+$/, "Informe um WhatsApp válido."),
  treatment: z.string().trim().min(1, "Selecione um tratamento.").max(120),
  urgency: z.enum(["routine", "urgent"]),
  origin_section: z.string().trim().min(1).max(80),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

export type CreateInquiryRequest = InsertInquiry;
export type InquiryResponse = Inquiry;
export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type CreateLeadRequest = z.infer<typeof createLeadRequestSchema>;
