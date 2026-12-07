import 'server-only';
import type {
  SubmissionKind,
  SubmissionPayload,
} from '@/lib/validation/submissions';
export interface SubmissionRecord {
  id: string;
  kind: SubmissionKind;
  payload: SubmissionPayload;
  createdAt: string;
  status: 'received' | 'pending_confirmation';
}
export interface SubmissionRepository {
  save(
    record: SubmissionRecord,
    idempotencyKey: string,
  ): Promise<{ id: string; duplicate: boolean }>;
}
export class ConfigurationError extends Error {}
export class PersistenceError extends Error {}
// No in-memory or temporary-file fallback: an unavailable store must never report success.
export class UnconfiguredRepository implements SubmissionRepository {
  async save(): Promise<never> {
    throw new ConfigurationError('Persistence is not configured');
  }
}
/** Adapter for a company-controlled HTTPS submission service. Contract: docs/INTEGRATION.md. */
export class HttpSubmissionRepository implements SubmissionRepository {
  constructor(
    private url: string,
    private token: string,
  ) {}
  async save(record: SubmissionRecord, idempotencyKey: string) {
    const response = await fetch(this.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.token}`,
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
      redirect: 'error',
    });
    if (!response.ok)
      throw new PersistenceError('Persistence rejected the request');
    const result: unknown = await response.json();
    if (
      !result ||
      typeof result !== 'object' ||
      !('id' in result) ||
      typeof result.id !== 'string' ||
      !result.id ||
      result.id.length > 200 ||
      !('durable' in result) ||
      result.durable !== true ||
      !('duplicate' in result) ||
      typeof result.duplicate !== 'boolean'
    )
      throw new PersistenceError('Invalid persistence acknowledgement');
    return { id: result.id, duplicate: result.duplicate };
  }
}
export function secureEndpoint(raw: string | undefined) {
  if (!raw) throw new ConfigurationError('Endpoint missing');
  const url = new URL(raw);
  if (url.protocol !== 'https:' || url.username || url.password || url.hash)
    throw new ConfigurationError('Endpoint must use HTTPS');
  return url.href;
}
export function repository(): SubmissionRepository {
  if (!process.env.SUBMISSION_STORE_URL || !process.env.SUBMISSION_STORE_TOKEN)
    return new UnconfiguredRepository();
  return new HttpSubmissionRepository(
    secureEndpoint(process.env.SUBMISSION_STORE_URL),
    process.env.SUBMISSION_STORE_TOKEN,
  );
}
