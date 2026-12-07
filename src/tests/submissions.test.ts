import { describe, it, expect, vi } from 'vitest';
import {
  handleSubmission,
  type Dependencies,
} from '@/lib/services/submissions';
import {
  ConfigurationError,
  UnconfiguredRepository,
  HttpSubmissionRepository,
} from '@/lib/repositories/submissions';
const payload = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  phone: '',
  subject: 'Business support',
  message: 'I would like to discuss my business.',
  consent: true,
  website: '',
};
function request(value: unknown = payload, origin = 'https://jasel.test') {
  return new Request('https://jasel.test/api/contact', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify(value),
  });
}
function deps(): Dependencies {
  return {
    store: {
      save: vi.fn().mockResolvedValue({ id: 'saved-id', duplicate: false }),
    },
    abuse: { check: vi.fn().mockResolvedValue(true) },
    notifier: { notify: vi.fn().mockResolvedValue('queued') },
  };
}
describe('submission server boundary (mocked integrations)', () => {
  it('acknowledges only after durable storage and notification attempt', async () => {
    const dependencies = deps();
    const response = await handleSubmission(request(), 'contact', dependencies);
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ ok: true, id: 'saved-id' });
    expect(dependencies.store.save).toHaveBeenCalledOnce();
    expect(dependencies.notifier.notify).toHaveBeenCalledWith(
      'saved-id',
      'contact',
    );
  });
  it('does not duplicate notifications for a stored duplicate', async () => {
    const dependencies = deps();
    vi.mocked(dependencies.store.save).mockResolvedValue({
      id: 'existing',
      duplicate: true,
    });
    const response = await handleSubmission(request(), 'contact', dependencies);
    expect(response.status).toBe(200);
    expect(dependencies.notifier.notify).not.toHaveBeenCalled();
  });
  it('preserves saved success if notification fails', async () => {
    const dependencies = deps();
    vi.mocked(dependencies.notifier.notify).mockRejectedValue(
      new Error('secret'),
    );
    const response = await handleSubmission(request(), 'contact', dependencies);
    expect(response.status).toBe(201);
    expect((await response.json()).message).toContain('saved');
  });
  it('rejects invalid input without calling storage', async () => {
    const dependencies = deps();
    expect(
      (await handleSubmission(request({}), 'contact', dependencies)).status,
    ).toBe(422);
    expect(dependencies.store.save).not.toHaveBeenCalled();
  });
  it('rejects cross-origin and missing origin', async () => {
    expect(
      (
        await handleSubmission(
          request(payload, 'https://attacker.test'),
          'contact',
          deps(),
        )
      ).status,
    ).toBe(403);
    const req = request();
    req.headers.delete('origin');
    expect((await handleSubmission(req, 'contact', deps())).status).toBe(403);
  });
  it('enforces content type, payload size and encoding', async () => {
    const req = request();
    req.headers.set('content-type', 'text/plain');
    expect((await handleSubmission(req, 'contact', deps())).status).toBe(415);
    expect(
      (
        await handleSubmission(
          request({ message: 'x'.repeat(20000) }),
          'contact',
          deps(),
        )
      ).status,
    ).toBe(413);
    const encoded = request();
    encoded.headers.set('content-encoding', 'gzip');
    expect((await handleSubmission(encoded, 'contact', deps())).status).toBe(
      400,
    );
  });
  it('fails closed if abuse control is unavailable', async () => {
    const dependencies = deps();
    vi.mocked(dependencies.abuse.check).mockRejectedValue(
      new ConfigurationError('secret'),
    );
    expect(
      (await handleSubmission(request(), 'contact', dependencies)).status,
    ).toBe(503);
    expect(dependencies.store.save).not.toHaveBeenCalled();
  });
  it('rejects rate-limited requests', async () => {
    const dependencies = deps();
    vi.mocked(dependencies.abuse.check).mockResolvedValue(false);
    const response = await handleSubmission(request(), 'contact', dependencies);
    expect(response.status).toBe(429);
    expect(response.headers.get('Retry-After')).toBe('600');
    expect(dependencies.store.save).not.toHaveBeenCalled();
  });
  it('reports missing persistence without success', async () => {
    const dependencies = deps();
    dependencies.store = new UnconfiguredRepository();
    const response = await handleSubmission(request(), 'contact', dependencies);
    expect(response.status).toBe(503);
    expect((await response.json()).ok).toBe(false);
  });
  it('does not expose persistence errors', async () => {
    const dependencies = deps();
    vi.mocked(dependencies.store.save).mockRejectedValue(
      new Error('PRIVATE SECRET'),
    );
    const response = await handleSubmission(request(), 'contact', dependencies);
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain('PRIVATE SECRET');
  });
  it('rejects unknown and not-open programmes', async () => {
    const value = {
      name: 'Jane',
      email: 'a@example.com',
      phone: '+21112345678',
      programme: 'startup-to-success',
      participantType: 'Individual',
      organization: '',
      background: 'Some background',
      motivation: 'Learn skills',
      outcomes: 'Develop a plan',
      additional: '',
      consent: true,
      website: '',
    };
    expect(
      (
        await handleSubmission(
          request({ ...value, programme: 'fake' }),
          'programme-applications',
          deps(),
        )
      ).status,
    ).toBe(422);
    expect(
      (await handleSubmission(request(value), 'programme-applications', deps()))
        .status,
    ).toBe(409);
  });
  it('rejects unavailable events and subscriptions', async () => {
    expect(
      (
        await handleSubmission(
          request({
            name: 'Jane',
            email: 'a@example.com',
            phone: '+21112345678',
            event: 'fake',
            organization: '',
            consent: true,
            website: '',
          }),
          'event-registrations',
          deps(),
        )
      ).status,
    ).toBe(409);
    expect(
      (
        await handleSubmission(
          request({ email: 'a@example.com', consent: true, website: '' }),
          'newsletter',
          deps(),
        )
      ).status,
    ).toBe(503);
  });
  it('requires an explicit durable acknowledgement from an HTTP store', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json({ id: 'demo' })),
    );
    try {
      await expect(
        new HttpSubmissionRepository('https://store.test', 'token').save(
          {
            id: 'id',
            kind: 'contact',
            payload,
            createdAt: new Date().toISOString(),
            status: 'received',
          },
          'key',
        ),
      ).rejects.toThrow('acknowledgement');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
