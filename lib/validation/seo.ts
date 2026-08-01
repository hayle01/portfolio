import { z } from "zod";

export const seoSettingsSchema = z.object({
  siteTitle: z.string().trim().min(1).max(120),
  titleTemplate: z.string().trim().min(1).max(160),
  defaultDescription: z.string().trim().min(1).max(300),
  canonicalDomain: z.string().trim().url(),
  defaultSocialImage: z.string().trim().url().optional().or(z.literal("")),
  socialProfiles: z
    .array(z.object({ platform: z.string().trim().min(1), url: z.string().trim().url() }))
    .default([]),
  robotsIndex: z.boolean().default(true),
  authorName: z.string().trim().min(1).max(160),
});

export type SeoSettingsInput = z.infer<typeof seoSettingsSchema>;

export const pageSeoSchema = z.object({
  path: z.string().trim().min(1).max(200),
  title: z.string().trim().max(70).optional(),
  description: z.string().trim().max(160).optional(),
  canonicalUrl: z.string().trim().url().optional().or(z.literal("")),
  ogTitle: z.string().trim().max(70).optional(),
  ogDescription: z.string().trim().max(160).optional(),
  ogImage: z.string().trim().url().optional().or(z.literal("")),
  index: z.boolean().default(true),
});

export type PageSeoInput = z.infer<typeof pageSeoSchema>;
