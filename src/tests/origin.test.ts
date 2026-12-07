import { afterEach, describe, expect, it, vi } from 'vitest';
import { isSameOrigin } from '@/lib/security/origin';
afterEach(() => vi.unstubAllEnvs());
describe('public origin checks', () => {
  it('accepts the browser Host when Next internally uses localhost', () => {
    vi.stubEnv('SITE_URL', '');
    const request = new Request('http://localhost:3000/api/contact', {
      headers: { Host: '127.0.0.1:3000', Origin: 'http://127.0.0.1:3000' },
    });
    expect(isSameOrigin(request)).toBe(true);
  });
  it('rejects different origins and missing origins', () => {
    vi.stubEnv('SITE_URL', '');
    expect(
      isSameOrigin(
        new Request('https://jasel.test', {
          headers: { Host: 'jasel.test', Origin: 'https://attacker.test' },
        }),
      ),
    ).toBe(false);
    expect(isSameOrigin(new Request('https://jasel.test'))).toBe(false);
  });
  it('uses the configured production origin without trusting forwarding headers', () => {
    vi.stubEnv('SITE_URL', 'https://jasel.test');
    const headers = {
      Host: 'internal:3000',
      Origin: 'https://jasel.test',
      'X-Forwarded-Host': 'attacker.test',
    };
    expect(
      isSameOrigin(
        new Request('http://internal:3000/api/contact', { headers }),
      ),
    ).toBe(true);
    expect(
      isSameOrigin(
        new Request('http://internal:3000/api/contact', {
          headers: { ...headers, Origin: 'https://attacker.test' },
        }),
      ),
    ).toBe(false);
  });
});
