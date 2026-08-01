export type PublicationState = "draft" | "published";

export interface Profile {
  _id: string;
  name: string;
  role: string;
  location: string;
  availability: string;
  statement: string;
  capabilities: Array<{
    title: string;
    description: string;
  }>;
  email?: string;
  linkedin?: string;
  updatedAt: Date;
}

export interface Experience {
  _id: string;
  role: string;
  organization: string;
  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;
  location: string;
  summary: string;
  responsibilities: Array<{ theme: string; detail: string }>;
  skillTags: string[];
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Education {
  _id: string;
  title: string;
  institution: string;
  startDate: Date;
  endDate?: Date;
  status: string;
  description?: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  issueDate: Date;
  expirationDate?: Date;
  credentialId?: string;
  credentialUrl?: string;
  documentUrl?: string;
  description?: string;
  isFeatured: boolean;
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type AccaExamStatus =
  | "passed"
  | "in-progress"
  | "awaiting-result"
  | "planned"
  | "exempted"
  | "not-started";

export interface AccaExam {
  _id: string;
  title: string;
  code: string;
  legacyCode?: string;
  journeyOrder: number;
  stage: string;
  status: AccaExamStatus;
  sittingDate?: Date;
  resultDate?: Date;
  score?: number;
  showScore: boolean;
  notes?: string;
  isPublished: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Recommendation {
  _id: string;
  quotation: string;
  personName: string;
  position: string;
  organization: string;
  relationship: string;
  photoUrl?: string;
  consentConfirmed: boolean;
  isFeatured: boolean;
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type PostStatus = "draft" | "scheduled" | "published";

export interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverImageUrl?: string;
  category: string;
  tags: string[];
  author: string;
  readTimeMinutes: number;
  status: PostStatus;
  publishedAt?: Date;
  updatedAt: Date;
  createdAt: Date;
  seoTitle?: string;
  seoDescription?: string;
}

export type InboxStatus = "unread" | "read" | "archived";
export type EmailDeliveryStatus = "pending" | "sent" | "failed";
export type ContactReason =
  | "employment-opportunity"
  | "erp-accounting-systems"
  | "finance-support"
  | "professional-networking"
  | "other";

export interface InboxMessage {
  _id: string;
  name: string;
  email: string;
  organization?: string;
  reason: ContactReason;
  message: string;
  status: InboxStatus;
  emailDelivery: EmailDeliveryStatus;
  emailDeliveryError?: string;
  internalNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CvVersion {
  _id: string;
  label: string;
  storageKey: string;
  originalFilename: string;
  mimeType: "application/pdf";
  fileSize: number;
  isActive: boolean;
  isPublic: boolean;
  downloadCount: number;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface SeoSettings {
  _id: string;
  siteTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  canonicalDomain: string;
  defaultSocialImage?: string;
  socialProfiles: Array<{ platform: string; url: string }>;
  robotsIndex: boolean;
  authorName: string;
  updatedAt: Date;
}

export interface PageSeo {
  _id: string;
  path: string;
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  index: boolean;
  updatedAt: Date;
}

export interface SiteSettings {
  _id: string;
  siteName: string;
  siteUrl: string;
  updatedAt: Date;
}

export type HealthCheckName =
  | "database"
  | "smtp"
  | "active-cv"
  | "sitemap"
  | "robots"
  | "env";
export type HealthStatus = "healthy" | "degraded" | "failed";

export interface HealthEvent {
  _id: string;
  check: HealthCheckName;
  status: HealthStatus;
  message?: string;
  checkedAt: Date;
}

export interface ActivityLog {
  _id: string;
  actor: string;
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

export interface AdminUser {
  _id: string;
  email: string;
  passwordHash: string;
  name: string;
  createdAt: Date;
}
