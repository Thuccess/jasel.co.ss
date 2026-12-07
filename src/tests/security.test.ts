import { describe, it, expect, vi, afterEach } from 'vitest';
import { HttpAbuseProtection, readLimitedJson } from '@/lib/security/abuse';
import { secureEndpoint } from '@/lib/repositories/submissions';
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
describe('security adapters', () => {
  it('rejects non-HTTPS and credential-bearing endpoints', () => {
    expect(() => secureEndpoint('http://store.test')).toThrow();
    expect(() => secureEndpoint('https://user:pass@store.test')).toThrow();
    expect(secureEndpoint('https://store.test/path')).toBe(
      'https://store.test/path',
    );
  });
  it('does not trust a malformed limiter acknowledgement', async () => {
    vi.stubEnv('RATE_LIMIT_URL', 'https://limiter.test');
    vi.stubEnv('RATE_LIMIT_TOKEN', 'test');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json({ allowed: 'true' })),
    );
    await expect(new HttpAbuseProtection().check('hash')).rejects.toThrow();
  });
  it('rejects a streamed payload without trusting content-length', async () => {
    const chunks = new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('x'.repeat(100)));
        controller.close();
      },
    });
    const request = new Request('https://jasel.test', {
      method: 'POST',
      body: chunks,
      duplex: 'half',
    } as RequestInit);
    await expect(readLimitedJson(request, 10)).rejects.toThrow('size');
  });
  it('rejects malformed JSON', async () => {
    await expect(
      readLimitedJson(
        new Request('https://jasel.test', { method: 'POST', body: '{bad' }),
      ),
    ).rejects.toThrow();
  });
});
