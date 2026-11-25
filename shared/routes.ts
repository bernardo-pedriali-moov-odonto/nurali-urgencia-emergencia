import { z } from 'zod';
import { createLeadRequestSchema, insertInquirySchema, inquiries } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  inquiries: {
    create: {
      method: 'POST' as const,
      path: '/api/inquiries' as const,
      input: insertInquirySchema,
      responses: {
        201: z.custom<typeof inquiries.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  leads: {
    create: {
      method: 'POST' as const,
      path: '/api/leads' as const,
      input: createLeadRequestSchema,
      responses: {
        201: z.object({
          name: z.string(),
          whatsapp: z.string(),
          treatment: z.string(),
          urgency: z.enum(["routine", "urgent"]),
          origin_section: z.string(),
          created_at: z.string(),
        }),
        400: errorSchemas.validation,
      },
    },
  },
  health: {
    path: '/api/health' as const,
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type InquiryInput = z.infer<typeof api.inquiries.create.input>;
export type InquiryResponse = z.infer<typeof api.inquiries.create.responses[201]>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;
export type LeadInput = z.infer<typeof api.leads.create.input>;
export type LeadResponse = z.infer<typeof api.leads.create.responses[201]>;
