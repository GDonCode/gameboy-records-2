// instrumentation.ts — runs once when the server starts. Logs every unhandled server error as one JSON line
// (path, route, digest, message) so it can be found in the host's logs. Swap the console call for an error
// tracker (Sentry etc.) here if you adopt one.
import type { Instrumentation } from 'next';

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const e = err as Error & { digest?: string };
  console.error(
    JSON.stringify({
      level: 'error',
      at: new Date().toISOString(),
      path: request.path,
      method: request.method,
      route: context.routePath,
      type: context.routeType,
      digest: e.digest,
      message: e.message,
    })
  );
};
