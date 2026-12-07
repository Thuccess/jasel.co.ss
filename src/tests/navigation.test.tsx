// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { Navigation } from '@/components/layout/Navigation';
vi.mock('next/navigation', () => ({
  usePathname: () => '/services/business-consulting',
}));
afterEach(cleanup);
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open');
  };
});
describe('navigation state', () => {
  it('marks the parent section as active', () => {
    render(<Navigation />);
    const services = screen.getAllByRole('link', { name: 'Services' });
    expect(services[0].getAttribute('aria-current')).toBe('page');
  });
  it('opens and dismisses the native mobile dialog', () => {
    render(<Navigation />);
    const menu = screen.getByRole('button', { name: 'Menu' });
    fireEvent.click(menu);
    expect(menu.getAttribute('aria-expanded')).toBe('true');
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(menu.getAttribute('aria-expanded')).toBe('false');
    expect(document.body.style.overflow).toBe('');
  });
});
