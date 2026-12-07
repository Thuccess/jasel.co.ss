// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from '@testing-library/react';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
describe('accessible submission feedback', () => {
  it('renders labelled fields and error summary', async () => {
    render(<SubmissionForm kind="contact" />);
    fireEvent.click(screen.getByRole('button', { name: 'Send request' }));
    await waitFor(() =>
      expect(screen.getByRole('alert').textContent).toContain('review'),
    );
    expect(
      screen.getByLabelText('Full name *').getAttribute('aria-invalid'),
    ).toBe('true');
  });
  it('preserves programme selection while closed', () => {
    render(
      <SubmissionForm
        kind="programme-applications"
        selection="startup-to-success"
        disabled
      />,
    );
    expect(
      (screen.getByLabelText('Selected programme *') as HTMLSelectElement)
        .value,
    ).toBe('startup-to-success');
    expect((screen.getByRole('button') as HTMLButtonElement).disabled).toBe(
      true,
    );
  });
  it('renders loading then truthful failure without clearing values', async () => {
    let finish: (value: Response) => void = () => {};
    vi.stubGlobal(
      'fetch',
      vi.fn(
        () =>
          new Promise<Response>((resolve) => {
            finish = resolve;
          }),
      ),
    );
    render(<SubmissionForm kind="newsletter" />);
    fireEvent.change(screen.getByLabelText('Email address *'), {
      target: { value: 'a@example.com' },
    });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() =>
      expect(screen.getByRole('button').textContent).toBe('Submitting…'),
    );
    finish(
      Response.json({ ok: false, message: 'Unavailable' }, { status: 503 }),
    );
    await waitFor(() =>
      expect(screen.getByRole('alert').textContent).toContain('Unavailable'),
    );
    expect(
      (screen.getByLabelText('Email address *') as HTMLInputElement).value,
    ).toBe('a@example.com');
  });
  it('announces actual success after a server acknowledgement', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ ok: true, message: 'Your request has been saved.' }),
        ),
    );
    render(<SubmissionForm kind="newsletter" />);
    fireEvent.change(screen.getByLabelText('Email address *'), {
      target: { value: 'a@example.com' },
    });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain('saved'),
    );
  });
});
