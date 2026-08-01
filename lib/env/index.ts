import { z } from "zod";

const envSchema = z.object({
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD_HASH: z.string().min(1),

  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  // NOT z.coerce.boolean() — that uses JS's `Boolean(value)` conversion,
  // where `Boolean("false")` is `true` (any non-empty string is truthy).
  // That bug had SMTP silently running with secure:true on a STARTTLS
  // port, producing an opaque "wrong version number" TLS error.
  SMTP_SECURE: z
    .string()
    .optional()
    .transform((value) => value === "true"),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  SMTP_FROM_EMAIL: z.string().email(),
  SMTP_NOTIFICATION_EMAIL: z.string().email(),

  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_SITE_NAME: z.string().min(1),

  CLOUDINARY_CLOUD_NAME: z.string().min(1),
  CLOUDINARY_API_KEY: z.string().min(1),
  CLOUDINARY_API_SECRET: z.string().min(1),
});

export type Env = z.infer<typeof envSchema>;

let cached: Env | null = null;

// Parsed lazily, on first property access, instead of at module import
// time. Public pages must degrade gracefully when the database (or SMTP,
// or Cloudinary) is unavailable (CLAUDE.md §20) — an eager parse would
// throw the moment any server component imports the db/email/storage
// layer, even for visitors who never trigger a mutation, which would turn
// a missing/misconfigured var into a hard crash instead of a caught,
// loggable error at the call site.
function loadEnv(): Env {
  if (!cached) {
    cached = envSchema.parse(process.env);
  }
  return cached;
}

export const env: Env = new Proxy({} as Env, {
  get(_target, prop: string | symbol) {
    return loadEnv()[prop as keyof Env];
  },
});
