import * as Sentry from "@sentry/nextjs";

export function captureError(error: unknown, context?: string) {
  if (error instanceof Error) {
    Sentry.captureException(error, {
      tags: { context },
    });
  } else {
    Sentry.captureMessage("Unknown error", {
      extra: { error, context },
    });
  }
}
