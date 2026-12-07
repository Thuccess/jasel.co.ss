'use client';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  schemas,
  type SubmissionKind,
  type SubmissionResponse,
} from '@/lib/validation/submissions';
import { fields } from './fields';
export function SubmissionForm({
  kind,
  selection = '',
  disabled = false,
  initialSubject = '',
}: {
  kind: SubmissionKind;
  selection?: string;
  disabled?: boolean;
  initialSubject?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmissionResponse | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const summary = useRef<HTMLDivElement>(null);
  const lock = useRef(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || disabled) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const checked = schemas[kind].safeParse({
      ...values,
      consent: values.consent === 'on',
    });
    if (!checked.success) {
      const errors: Record<string, string[]> = {};
      for (const issue of checked.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        (errors[key] ??= []).push(issue.message);
      }
      setResult({
        ok: false,
        message: 'Please review the highlighted fields.',
        errors,
      });
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    lock.current = true;
    setBusy(true);
    setResult(null);
    try {
      const response = await fetch(`/api/${kind}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checked.data),
        signal: AbortSignal.timeout(30000),
      });
      const data: SubmissionResponse = await response.json();
      setResult(data);
      if (response.ok && data.ok) {
        form.reset();
        setCounts({});
      }
    } catch {
      setResult({
        ok: false,
        message:
          'We could not confirm receipt. Your entries are still here. Please try again later.',
      });
    } finally {
      lock.current = false;
      setBusy(false);
      requestAnimationFrame(() => summary.current?.focus());
    }
  }
  return (
    <form
      className="submission-form"
      method="post"
      action={`/api/${kind}`}
      onSubmit={submit}
      noValidate
      aria-busy={busy}
      aria-labelledby={kind !== 'newsletter' ? `${kind}-heading` : undefined}
      aria-label={kind === 'newsletter' ? 'Newsletter request' : undefined}
    >
      {kind !== 'newsletter' && (
        <div className="form-heading">
          <span className="eyebrow">Let’s start with you</span>
          <h2 id={`${kind}-heading`}>
            {kind === 'contact'
              ? 'Your enquiry'
              : kind === 'consultations'
                ? 'Your consultation details'
                : kind === 'programme-applications'
                  ? 'Your application details'
                  : 'Your registration details'}
          </h2>
          <p>
            Fields marked <span aria-hidden="true">*</span>
            <span className="sr-only">with an asterisk</span> are required.
            Share only what is relevant to your request.
          </p>
        </div>
      )}
      {result && (
        <div
          ref={summary}
          tabIndex={-1}
          role={result.ok ? 'status' : 'alert'}
          className={`form-message ${result.ok ? 'success' : ''}`}
        >
          <p>{result.message}</p>
          {result.errors && (
            <ul>
              {Object.entries(result.errors).map(([name, messages]) => (
                <li key={name}>
                  <a href={`#${kind}-${name}`}>{messages.join(' ')}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <fieldset
        disabled={disabled || busy}
        className="border-0 p-0 m-0 min-w-0"
      >
        <legend className="sr-only">
          {kind === 'newsletter' ? 'Newsletter request' : 'Your details'}
        </legend>
        <div className="form-grid">
          {fields[kind].map((field) => {
            const id = `${kind}-${field.name}`;
            const error = result?.errors?.[field.name];
            const common = {
              id,
              name: field.name,
              required: field.required,
              'aria-invalid': Boolean(error),
              'aria-describedby':
                [
                  field.type === 'textarea' && field.max ? `${id}-hint` : '',
                  error ? `${id}-error` : '',
                ]
                  .filter(Boolean)
                  .join(' ') || undefined,
              defaultValue:
                field.name === 'subject'
                  ? initialSubject
                  : field.name === 'programme' ||
                      field.name === 'service' ||
                      field.name === 'event'
                    ? selection
                    : undefined,
            };
            return (
              <div
                className={`form-field ${field.type === 'textarea' ? 'wide' : ''}`}
                key={field.name}
              >
                <label htmlFor={id}>
                  {field.label}
                  {field.required ? ' *' : ''}
                </label>
                {field.type === 'select' ? (
                  <select {...common}>
                    <option value="">Choose an option</option>
                    {field.options?.map((option) => (
                      <option value={option.value} key={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    {...common}
                    maxLength={field.max}
                    onChange={(event) =>
                      setCounts((previous) => ({
                        ...previous,
                        [field.name]: event.target.value.length,
                      }))
                    }
                  />
                ) : (
                  <input
                    {...common}
                    type={field.type ?? 'text'}
                    maxLength={field.max}
                    autoComplete={field.autoComplete}
                  />
                )}{' '}
                {field.type === 'textarea' && field.max && (
                  <span
                    id={`${id}-hint`}
                    className={`character-count ${counts[field.name] === field.max ? 'at-limit' : ''}`}
                  >
                    {counts[field.name] ?? 0} / {field.max} characters
                  </span>
                )}
                {error && (
                  <span id={`${id}-error`} className="field-error">
                    {error.join(' ')}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor={`${kind}-website`}>Leave this field empty</label>
          <input
            id={`${kind}-website`}
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <label className="consent" htmlFor={`${kind}-consent`}>
          <input
            id={`${kind}-consent`}
            type="checkbox"
            name="consent"
            required
            aria-invalid={Boolean(result?.errors?.consent)}
            aria-describedby={
              result?.errors?.consent ? `${kind}-consent-error` : undefined
            }
          />
          <span>
            I agree to the use of my information to respond to this request, as
            described in the <Link href="/privacy">privacy notice</Link>.
            {kind === 'newsletter'
              ? ' I would like to receive JASEL updates.'
              : ''}
            {result?.errors?.consent && (
              <span
                id={`${kind}-consent-error`}
                className="field-error consent-error"
              >
                {result.errors.consent.join(' ')}
              </span>
            )}
          </span>
        </label>
        <button type="submit" className="button" disabled={busy || disabled}>
          {busy && <span className="button-spinner" aria-hidden="true" />}
          {busy
            ? 'Submitting…'
            : kind === 'newsletter'
              ? 'Request updates'
              : kind === 'programme-applications'
                ? 'Submit application'
                : 'Send request'}
          {!busy && <Icon name="send" />}
        </button>
      </fieldset>
      <p className="form-note mt-4">
        {kind === 'newsletter'
          ? 'A request does not activate a subscription. Confirmation is required before updates can be sent.'
          : 'Required fields are marked *. Please avoid including sensitive personal or financial information.'}
      </p>
    </form>
  );
}
