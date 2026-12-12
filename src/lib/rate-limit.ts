/**
 * Small fixed-window limiter kept in memory. It slows down password guessing and form spam on a
 * single server; on serverless hosting each instance counts separately, so treat it as a first line only.
 */
const hits = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(request: Request, bucket: string, limit: number, windowMs: number): boolean {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const ip = forwarded || request.headers.get('x-real-ip') || 'local';
  const key = `${bucket}:${ip}`;
  const now = Date.now();

  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}
