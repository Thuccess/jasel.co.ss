# Server integration contract

No database or provider existed in the supplied repository. No service account, database, infrastructure subscription or cost has been created. The site includes a typed HTTPS adapter for an existing company-controlled service, plus explicit unavailable behavior. **It does not include a hosted database or a deployment of the service described below.** Choose an operator-approved provider before implementing and enabling that service. Unit tests mock these contracts and do not prove real delivery.

## Durable submission repository

Set `SUBMISSION_STORE_URL` to an HTTPS POST endpoint and `SUBMISSION_STORE_TOKEN` to its least-privilege bearer credential. Redirects are rejected. Request JSON: `{ id, kind, payload, createdAt, status }`. The `Idempotency-Key` header is a deterministic SHA-256 digest of the normalized request and its kind.

The service must atomically persist the record before returning a 2xx response with JSON `{ "id": "stored-record-id", "durable": true, "duplicate": false }`. For a duplicate, return the original ID and `duplicate: true`. Idempotency keys must be unique at the database level; the current application treats identical submissions as the same request. Restrict kinds, validate payloads independently, encrypt transport/storage, deny public reads and define deletion/retention procedures. Implement the contract using an appropriate transactional store; never acknowledge an in-memory write as durable persistence.

Recommended logical record: ID, kind, normalized payload, consent timestamp and notice version, created timestamp, received status, unique idempotency digest, notification status and review history. Consent acknowledgement, notice version (`website-v1`) and timestamp are available in the submitted payload/record. Update the notice version whenever the approved privacy notice changes. Do not log payloads or tokens.

## Distributed abuse protection

Set `RATE_LIMIT_URL` and `RATE_LIMIT_TOKEN` for an HTTPS POST endpoint accepting `{ key, limit: 5, windowSeconds: 600 }`, returning `{ "allowed": true }` or `{ "allowed": false }`. Apply an atomic shared counter and expiry across all instances. On Vercel the app hashes the platform-controlled client IP and form kind. Self-hosted deployments use a conservative shared bucket until the operator implements a trusted proxy policy. Do not trust arbitrary `X-Forwarded-For` input.

The app rejects missing/failed/malformed limiter acknowledgements. It never substitutes a process-local rate limit. Add infrastructure-level request/concurrency limits and bot controls before enabling high-volume collection.

## Notification queue

Optional `NOTIFICATION_URL` / `NOTIFICATION_TOKEN`: HTTPS POST `{ id, kind }`, bearer authorization, `Idempotency-Key: <record-id>`. This receives a reference, not a full private payload. A 2xx acknowledges queued work only. The queue must resolve the stored record securely, use a verified sender and confirmed recipient, retry transient failures, deduplicate work and expose operator delivery status.

Storage success remains success if notification fails. A duplicate request does not retrigger notification. The operator must reconcile stored records whose notification was not queued, through an outbox/worker or an administrative review process. No email receipt, appointment or admission is promised by the app.

## Programme and event gates

All five programmes have `applicationStatus: 'unconfirmed'`. Open applications only after confirming dates, duration, fees and delivery details, then updating canonical content. The API rejects unsupported and not-open programmes. Unknown/unpublished/closed/past events cannot receive registrations. Capacity-limited events remain unavailable until a transactional reservation adapter is added; the current HTTP adapter does not enforce capacity and therefore cannot accept them.

## Newsletter lifecycle

The newsletter endpoint intentionally returns 503, without saving or subscribing anyone. Before enabling it, implement a real provider adapter, verified sender, expiring single-use verification tokens, double opt-in, duplicate subscriber handling, signed unsubscribe links and a durable suppression list. Model states as `pending_confirmation`, `active`, `unsubscribed` and `suppressed`; no campaign can send to any state except `active`. Preserve suppressions across imports/re-submissions and avoid exposing whether a particular address exists. No fake subscribe success or local subscriber list is provided.

## Public-data release checklist

Approve privacy notice, retention period, processors and privacy contact; configure actual services; verify an actual stored request, duplicate handling, distributed limiting, notification queue retry and deletion. Run staging end-to-end checks with test data. Configuration alone is not proof these contracts have been implemented correctly.
