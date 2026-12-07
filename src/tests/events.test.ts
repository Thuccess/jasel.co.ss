import { it, expect } from 'vitest';
import { registrationAvailability } from '@/lib/services/events';
import type { CompanyEvent } from '@/content/publishing';
it('enforces publication, date, status and capacity before event registration', () => {
  const fixture: CompanyEvent = {slug:'fixture',title:'Test fixture only',description:'Not published business content',startsAt:'2027-01-01T10:00:00+02:00',location:'Test',format:'Test',registrationStatus:'open',requirements:[],status:'published'};
  const now = Date.parse('2026-10-30T10:00:00+02:00');
  expect(registrationAvailability(fixture, now)).toBe('open');
  expect(registrationAvailability({...fixture,status:'draft'}, now)).toBe('closed');
  expect(registrationAvailability({...fixture,registrationStatus:'closed'}, now)).toBe('closed');
  expect(registrationAvailability(fixture, Date.parse('2027-02-01'))).toBe('closed');
  expect(registrationAvailability({...fixture,capacity:10}, now)).toBe('capacity_unavailable');
});
