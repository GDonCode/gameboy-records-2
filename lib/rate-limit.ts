// lib/rate-limit.ts
// Small in-memory limiter for public POST routes (newsletter, sign-up). The site runs as one Node process,
// so a Map is enough; counts reset on restart. Put a CDN/WAF limit in front if you ever run several instances.

const hits = new Map<string, number[]>();

/** The visitor's address as the reverse proxy saw it (the proxy appends it last, so earlier entries can be forged). */
export function clientIp(request: Request): string {
  const real = request.headers.get('x-real-ip');
  if (real) return real.trim();
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',').pop()!.trim();
  return 'unknown';
}

/** Returns true if this request is over the limit: more than `max` calls from one visitor within `windowMs`. */
export function rateLimited(request: Request, name: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const key = `${name}:${clientIp(request)}`;
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (now - times[times.length - 1] >= windowMs) hits.delete(k);
    }
  }
  return recent.length > max;
}

export function tooManyRequests() {
  return Response.json({ error: 'Too many attempts. Please wait a few minutes and try again.' }, { status: 429, headers: { 'Retry-After': '600' } });
}
