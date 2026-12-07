import { expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { proxy } from '@/proxy';
it('rejects unknown and unpublished content before streaming begins', () => {
  for (const path of [
    '/services/fake',
    '/programmes/fake',
    '/insights/fake',
    '/events/fake',
    '/services/business-consulting/extra',
    '/services/%ZZ',
  ]) {
    expect(proxy(new NextRequest(`https://jasel.test${path}`)).status).toBe(
      404,
    );
  }
});
it('allows real catalogues and canonical detail pages', () => {
  for (const path of [
    '/services',
    '/services/business-consulting',
    '/programmes/startup-to-success',
    '/events',
    '/insights',
  ]) {
    expect(
      proxy(new NextRequest(`https://jasel.test${path}`)).headers.get(
        'x-middleware-next',
      ),
    ).toBe('1');
  }
});
