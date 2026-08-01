import "server-only";

import type { Collection } from "mongodb";
import { getDb } from "@/lib/db";
import type {
  Profile,
  Experience,
  Education,
  Certificate,
  AccaExam,
  Recommendation,
  Post,
  InboxMessage,
  CvVersion,
  SeoSettings,
  PageSeo,
  SiteSettings,
  HealthEvent,
  ActivityLog,
  AdminUser,
} from "@/models/types";

// Mongo's `_id` is an ObjectId at rest; these accessors are typed against
// the domain interfaces (which model `_id` as string) because every
// query/mutation module maps documents through a serializer before they
// reach a component or API response — see features/*/queries.ts.
async function collection<T extends { _id: string }>(
  name: string
): Promise<Collection<Omit<T, "_id">>> {
  const db = await getDb();
  return db.collection<Omit<T, "_id">>(name);
}

export const collections = {
  profile: () => collection<Profile>("profile"),
  experiences: () => collection<Experience>("experiences"),
  education: () => collection<Education>("education"),
  certificates: () => collection<Certificate>("certificates"),
  accaExams: () => collection<AccaExam>("accaExams"),
  recommendations: () => collection<Recommendation>("recommendations"),
  posts: () => collection<Post>("posts"),
  inboxMessages: () => collection<InboxMessage>("inboxMessages"),
  cvVersions: () => collection<CvVersion>("cvVersions"),
  seoSettings: () => collection<SeoSettings>("seoSettings"),
  pageSeo: () => collection<PageSeo>("pageSeo"),
  siteSettings: () => collection<SiteSettings>("siteSettings"),
  healthEvents: () => collection<HealthEvent>("healthEvents"),
  activityLogs: () => collection<ActivityLog>("activityLogs"),
  users: () => collection<AdminUser>("users"),
};
