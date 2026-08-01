// A hidden form field that only bots fill in. If it has any value, treat
// the submission as spam without telling the sender why (don't help bots
// tune around the check).
export const HONEYPOT_FIELD_NAME = "website_url";

export function isHoneypotTripped(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}
