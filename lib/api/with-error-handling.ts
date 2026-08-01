import { NextResponse } from "next/server";

// Wraps an admin API route handler so an unexpected failure (most often
// the database being unreachable) returns a clean, generic JSON error
// instead of letting the raw exception/stack trace reach the response
// (CLAUDE.md §9.3 / §15: never expose stack traces to the browser).
export function withErrorHandling<Args extends unknown[]>(
  handler: (...args: Args) => Promise<Response>
) {
  return async (...args: Args): Promise<Response> => {
    try {
      return await handler(...args);
    } catch (error) {
      console.error("[api] unhandled route error:", error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again shortly." },
        { status: 503 }
      );
    }
  };
}
