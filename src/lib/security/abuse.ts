import 'server-only';
import { createHash } from 'node:crypto';
import {
  ConfigurationError,
  secureEndpoint,
} from '@/lib/repositories/submissions';
export interface AbuseProtection {
  check(key: string): Promise<boolean>;
}
/** Atomic distributed rate limit must be implemented by the configured gateway. */
export class HttpAbuseProtection implements AbuseProtection {
  async check(key: string) {
    if (!process.env.RATE_LIMIT_URL || !process.env.RATE_LIMIT_TOKEN)
      throw new ConfigurationError(
        'Distributed abuse protection is not configured',
      );
    const response = await fetch(secureEndpoint(process.env.RATE_LIMIT_URL), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.RATE_LIMIT_TOKEN}`,
      },
      body: JSON.stringify({ key, limit: 5, windowSeconds: 600 }),
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
      redirect: 'error',
    });
    if (!response.ok)
      throw new ConfigurationError('Abuse protection is unavailable');
    const data: unknown = await response.json();
    if (
      !data ||
      typeof data !== 'object' ||
      !('allowed' in data) ||
      typeof data.allowed !== 'boolean'
    )
      throw new ConfigurationError('Invalid rate limit acknowledgement');
    return data.allowed;
  }
}
export function abuseKey(request: Request, kind: string) {
  // Only trust the platform-controlled header on Vercel. Self-hosts share a conservative bucket.
  const ip = process.env.VERCEL
    ? (request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ??
      'unknown')
    : 'shared';
  return createHash('sha256').update(`${ip}:${kind}`).digest('hex');
}
export async function readLimitedJson(
  request: Request,
  maxBytes = 16384,
): Promise<unknown> {
  if (
    request.headers.has('content-encoding') &&
    request.headers.get('content-encoding') !== 'identity'
  )
    throw new Error('encoding');
  if (Number(request.headers.get('content-length')) > maxBytes)
    throw new Error('size');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('json');
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error('size');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}
