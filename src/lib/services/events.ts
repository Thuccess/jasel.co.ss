import 'server-only';
import type { CompanyEvent } from '@/content/publishing';

export function registrationAvailability(event: CompanyEvent, now = Date.now()): 'open' | 'closed' | 'capacity_unavailable' {
  const startsAt = Date.parse(event.startsAt);
  if (event.status !== 'published' || event.registrationStatus !== 'open' || !Number.isFinite(startsAt) || startsAt <= now) return 'closed';
  return event.capacity === undefined ? 'open' : 'capacity_unavailable';
}
