import "server-only";

// Wraps a data query so a database/SMTP/storage outage degrades to a
// fallback value with a logged error instead of crashing the page
// (CLAUDE.md §20: "Database unavailable: show a safe public fallback and
// log the error").
export async function safeFetch<T>(query: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await query();
  } catch (error) {
    console.error("[safeFetch] query failed, using fallback:", error);
    return fallback;
  }
}
