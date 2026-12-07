import { describe, it, expect } from 'vitest';
import { services, findService } from '@/content/services';
import { programmes, findProgramme } from '@/content/programmes';
import { method, navigation } from '@/content/company';
import {
  publishedInsights,
  publishedEvents,
  findInsight,
  insights,
} from '@/content/publishing';
import { pageMetadata } from '@/config/site';
import { schemas } from '@/lib/validation/submissions';
describe('content integrity', () => {
  it('keeps every service and related programme resolvable', () => {
    expect(services).toHaveLength(6);
    for (const item of services) {
      expect(findService(item.slug)).toBe(item);
      for (const slug of item.relatedProgrammes)
        expect(findProgramme(slug)).toBeDefined();
    }
    expect(new Set(services.map((item) => item.slug)).size).toBe(6);
  });
  it('keeps every programme and service relationship resolvable', () => {
    expect(programmes).toHaveLength(5);
    for (const item of programmes) {
      expect(findProgramme(item.slug)).toBe(item);
      expect(item.applicationStatus).toBe('unconfirmed');
      expect(item.fees).toBeNull();
      for (const slug of item.relatedServices)
        expect(findService(slug)).toBeDefined();
    }
  });
  it('uses the approved five-step method', () => {
    expect(method.map((item) => item.title)).toEqual([
      'Understand',
      'Strategize',
      'Implement',
      'Measure',
      'Grow',
    ]);
  });
  it('does not publish prototype articles, events or unknown slugs', () => {
    expect(publishedInsights()).toEqual([]);
    expect(publishedEvents()).toEqual([]);
    expect(findInsight('fake')).toBeUndefined();
  });
  it('filters drafts before resolving them', () => {
    insights.push({
      slug: 'draft-test',
      title: 'Draft',
      summary: 'Draft',
      body: [],
      author: 'Test',
      category: 'Test',
      publishedAt: '2026-10-30',
      status: 'draft',
    });
    try {
      expect(findInsight('draft-test')).toBeUndefined();
    } finally {
      insights.pop();
    }
  });
  it('uses unique real navigation paths and page metadata', () => {
    expect(new Set(navigation.map((item) => item.href)).size).toBe(
      navigation.length,
    );
    expect(pageMetadata('Title', 'Description', '/about').description).toBe(
      'Description',
    );
    expect(findService('missing')).toBeUndefined();
  });
});
describe('validation', () => {
  it('normalizes emails and names', () => {
    const parsed = schemas.contact.parse({
      name: '  Jane  ',
      email: 'JANE@example.com',
      phone: '',
      subject: 'Enquiry',
      message: 'Hello JASEL',
      consent: true,
      website: '',
    });
    expect(parsed.name).toBe('Jane');
    expect(parsed.email).toBe('jane@example.com');
  });
  it('rejects unknown programme, missing consent and honeypots', () => {
    expect(
      schemas['programme-applications'].safeParse({ programme: 'unknown' })
        .success,
    ).toBe(false);
    expect(
      schemas.newsletter.safeParse({ email: 'a@example.com', consent: false })
        .success,
    ).toBe(false);
    expect(
      schemas.newsletter.safeParse({
        email: 'a@example.com',
        consent: true,
        website: 'bot',
      }).success,
    ).toBe(false);
  });
  it('rejects unknown fields and oversized messages', () => {
    const value = {
      name: 'Jane',
      email: 'a@example.com',
      subject: 'Hi',
      message: 'Hello',
      consent: true,
    };
    expect(schemas.contact.safeParse({ ...value, admin: true }).success).toBe(
      false,
    );
    expect(
      schemas.contact.safeParse({ ...value, message: 'x'.repeat(5001) })
        .success,
    ).toBe(false);
  });
});
