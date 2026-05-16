import { NextResponse } from "next/server";
import { logger } from "./logger";
import { AuthError, SubscriptionError, ValidationError, NotFoundError } from "./errors";

/**
 * Standardized API Error Response wrapper
 * Captures errors, logs them with identifiers, and returns clean JSON.
 */
export function handleApiError(error: any, path: string, userId?: string | null) {
  const metadata = { path, userId };

  // 1. Auth Errors (401)
  if (error instanceof AuthError) {
    logger.warn(`Unauthorized access attempt: ${error.message}`, metadata);
    return NextResponse.json({ error: error.message }, { status: 401 });
  }

  // 2. Validation Errors (400)
  if (error instanceof ValidationError) {
    logger.warn(`Input validation failed: ${error.message}`, metadata);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  // 3. Subscription Errors (403)
  if (error instanceof SubscriptionError) {
    logger.warn(`Subscription restriction: ${error.message}`, metadata);
    return NextResponse.json({ error: error.message }, { status: 403 });
  }

  // 4. Not Found (404)
  if (error instanceof NotFoundError) {
    logger.warn(`Resource not found: ${error.message}`, metadata);
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  // 5. Fallback: Unexpected Server Error (500)
  logger.error(`Unhandled API Error at ${path}: ${error.message}`, error, metadata);
  
  return NextResponse.json(
    { error: "An unexpected error occurred. Our team has been notified." },
    { status: 500 }
  );
}
