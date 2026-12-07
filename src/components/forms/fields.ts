import type { SubmissionKind } from '@/lib/validation/submissions';
import { services } from '@/content/services';
import { programmes } from '@/content/programmes';
export interface Field {
  name: string;
  label: string;
  type?: 'email' | 'tel' | 'textarea' | 'select';
  required?: boolean;
  max?: number;
  autoComplete?: string;
  options?: { value: string; label: string }[];
}
const choices = (values: string[]) =>
  values.map((value) => ({ value, label: value }));
const name: Field = {
  name: 'name',
  label: 'Full name',
  required: true,
  max: 120,
  autoComplete: 'name',
};
const email: Field = {
  name: 'email',
  label: 'Email address',
  type: 'email',
  required: true,
  max: 254,
  autoComplete: 'email',
};
const phone: Field = {
  name: 'phone',
  label: 'Phone number',
  type: 'tel',
  required: true,
  max: 30,
  autoComplete: 'tel',
};
const organization: Field = {
  name: 'organization',
  label: 'Organization or business',
  max: 200,
  autoComplete: 'organization',
};
export const fields: Record<SubmissionKind, Field[]> = {
  contact: [
    name,
    email,
    { ...phone, required: false },
    { name: 'subject', label: 'Subject', required: true, max: 200 },
    {
      name: 'message',
      label: 'Your message',
      type: 'textarea',
      required: true,
      max: 5000,
    },
  ],
  consultations: [
    name,
    email,
    phone,
    { ...organization, required: true },
    {
      name: 'category',
      label: 'Business category',
      type: 'select',
      required: true,
      options: choices([
        'Entrepreneur',
        'Startup',
        'SME',
        'Established company',
        'NGO',
        'Education',
        'Youth group',
        'Women-led enterprise',
        'Other',
      ]),
    },
    {
      name: 'service',
      label: 'Service of interest',
      type: 'select',
      required: true,
      options: services.map((item) => ({
        value: item.slug,
        label: item.title,
      })),
    },
    {
      name: 'challenge',
      label: 'Main business challenge',
      type: 'textarea',
      required: true,
      max: 5000,
    },
    {
      name: 'format',
      label: 'Preferred consultation format',
      type: 'select',
      required: true,
      options: choices([
        'In person',
        'Online',
        'Private coaching',
        'Group discussion',
      ]),
    },
    { name: 'scheduling', label: 'Scheduling preference (optional)', max: 300 },
    {
      name: 'additional',
      label: 'Additional information (optional)',
      type: 'textarea',
      max: 3000,
    },
  ],
  'programme-applications': [
    name,
    email,
    phone,
    {
      name: 'programme',
      label: 'Selected programme',
      type: 'select',
      required: true,
      options: programmes.map((item) => ({
        value: item.slug,
        label: item.title,
      })),
    },
    {
      name: 'participantType',
      label: 'Participant type',
      type: 'select',
      required: true,
      options: choices([
        'Individual',
        'Business owner',
        'Organization representative',
        'Student',
        'Youth group',
      ]),
    },
    organization,
    {
      name: 'background',
      label: 'Relevant background',
      type: 'textarea',
      required: true,
      max: 3000,
    },
    {
      name: 'motivation',
      label: 'Why would you like to participate?',
      type: 'textarea',
      required: true,
      max: 3000,
    },
    {
      name: 'outcomes',
      label: 'What would you like to achieve?',
      type: 'textarea',
      required: true,
      max: 3000,
    },
    {
      name: 'additional',
      label: 'Additional information (optional)',
      type: 'textarea',
      max: 3000,
    },
  ],
  'event-registrations': [
    name,
    email,
    phone,
    { name: 'event', label: 'Event', required: true, max: 150 },
    organization,
  ],
  newsletter: [email],
};
