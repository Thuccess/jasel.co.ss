import { describe, it, expect, vi, afterEach } from 'vitest';
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});
describe('domain-aware SEO', () => {
  it('publishes no invented sitemap domain when unconfigured', async () => {
    vi.stubEnv('SITE_URL', '');
    vi.resetModules();
    const { default: sitemap } = await import('@/app/sitemap');
    const { default: robots } = await import('@/app/robots');
    expect(sitemap()).toEqual([]);
    expect(robots().rules).toMatchObject({ disallow: '/' });
  });
  it('includes every concrete approved route when configured', async () => {
    vi.stubEnv('SITE_URL', 'https://jasel.test');
    vi.resetModules();
    const { default: sitemap } = await import('@/app/sitemap');
    const entries = sitemap();
    expect(entries).toHaveLength(25);
    expect(
      entries.every((item) => item.url.startsWith('https://jasel.test/')),
    ).toBe(true);
    expect(entries.some((item) => item.url.includes('/insights/'))).toBe(false);
    const { pageMetadata } = await import('@/config/site');
    expect(
      String(
        pageMetadata('About', 'Description', '/about').alternates?.canonical,
      ),
    ).toBe('https://jasel.test/about');
  });
  it('rejects a non-HTTPS or path-qualified public domain', async () => {
    vi.stubEnv('SITE_URL', 'http://jasel.test/path');
    vi.resetModules();
    await expect(import('@/config/site')).rejects.toThrow('HTTPS origin');
  });
});
