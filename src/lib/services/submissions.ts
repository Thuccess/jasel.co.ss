import 'server-only';
import { createHash, randomUUID } from 'node:crypto';
import {
  schemas,
  type SubmissionKind,
  type SubmissionResponse,
  type SubmissionPayload,
} from '@/lib/validation/submissions';
import { findProgramme } from '@/content/programmes';
import { findEvent } from '@/content/publishing';
import { registrationAvailability } from '@/lib/services/events';
import { isSameOrigin } from '@/lib/security/origin';
import {
  repository,
  ConfigurationError,
  type SubmissionRepository,
} from '@/lib/repositories/submissions';
import {
  HttpAbuseProtection,
  abuseKey,
  readLimitedJson,
  type AbuseProtection,
} from '@/lib/security/abuse';
import {
  WebhookNotifier,
  type NotificationService,
} from '@/lib/notifications/notifier';
export interface Dependencies {
  store: SubmissionRepository;
  abuse: AbuseProtection;
  notifier: NotificationService;
}
function reply(status: number, data: SubmissionResponse) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...(status === 429 ? { 'Retry-After': '600' } : {}),
    },
  });
}
export async function handleSubmission(
  request: Request,
  kind: SubmissionKind,
  injected?: Dependencies,
): Promise<Response> {
  if (!isSameOrigin(request))
    return reply(403, {
      ok: false,
      message: 'Please send this request from the JASEL website.',
    });
  if (
    request.headers.get('content-type')?.split(';')[0].trim() !==
    'application/json'
  )
    return reply(415, { ok: false, message: 'A JSON request is required.' });
  let raw: unknown;
  try {
    raw = await readLimitedJson(request);
  } catch (error) {
    return reply(
      error instanceof Error && error.message === 'size' ? 413 : 400,
      {
        ok: false,
        message: 'The request could not be read. Check its size and format.',
      },
    );
  }
  const parsed = schemas[kind].safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      (errors[String(issue.path[0] ?? 'form')] ??= []).push(issue.message);
    }
    return reply(422, {
      ok: false,
      message: 'Please review the form fields.',
      errors,
    });
  }
  const payload = parsed.data as SubmissionPayload;
  if (
    kind === 'programme-applications' &&
    findProgramme(String(payload.programme))?.applicationStatus !== 'open'
  )
    return reply(409, {
      ok: false,
      message:
        'Applications for this programme are not confirmed open. Please contact JASEL to enquire.',
    });
  if (kind === 'event-registrations') {
    const event = findEvent(String(payload.event));
    if (!event || registrationAvailability(event) === 'closed')
      return reply(409, {
        ok: false,
        message: 'This event is not available for registration.',
      });
    // A capacity adapter is required before publishing a capacity-limited event.
    if (registrationAvailability(event) === 'capacity_unavailable')
      return reply(503, {
        ok: false,
        message:
          'Registration for this event is unavailable. Please contact JASEL.',
      });
  }
  // Newsletter activation, verification and suppression require a real mailing provider.
  if (kind === 'newsletter')
    return reply(503, {
      ok: false,
      message:
        'Newsletter subscriptions are not available yet. Your email has not been subscribed or saved.',
    });
  try {
    const dependencies = injected ?? {
      store: repository(),
      abuse: new HttpAbuseProtection(),
      notifier: new WebhookNotifier(),
    };
    if (!(await dependencies.abuse.check(abuseKey(request, kind))))
      return reply(429, {
        ok: false,
        message: 'Too many requests. Please try again in 10 minutes.',
      });
    const { website: honeypot, ...data } = payload;
    void honeypot;
    const key = createHash('sha256')
      .update(
        `${kind}:${JSON.stringify(Object.entries(data).sort(([a], [b]) => a.localeCompare(b)))}`,
      )
      .digest('hex');
    const saved = await dependencies.store.save(
      {
        id: randomUUID(),
        kind,
        payload: { ...data, privacyNoticeVersion: 'website-v1' },
        createdAt: new Date().toISOString(),
        status: 'received',
      },
      key,
    );
    let delivery = 'unconfigured';
    if (!saved.duplicate) {
      try {
        delivery = await dependencies.notifier.notify(saved.id, kind);
      } catch {
        delivery = 'failed';
      }
    }
    return reply(saved.duplicate ? 200 : 201, {
      ok: true,
      id: saved.id,
      message: saved.duplicate
        ? 'This request has already been received.'
        : delivery === 'queued'
          ? 'Your request has been received. Arrangements are confirmed separately.'
          : 'Your request has been saved. An email notification could not be confirmed. Arrangements are confirmed separately.',
    });
  } catch (error) {
    return reply(503, {
      ok: false,
      message:
        error instanceof ConfigurationError
          ? 'Online enquiries are temporarily unavailable. Your request has not been confirmed. Please try again later.'
          : 'We could not confirm that your request was stored. Please try again later.',
    });
  }
}
