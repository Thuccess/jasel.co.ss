import { z } from 'zod';
import { services } from '@/content/services';
import { programmes } from '@/content/programmes';
export const submissionKinds = [
  'contact',
  'consultations',
  'programme-applications',
  'event-registrations',
  'newsletter',
] as const;
export type SubmissionKind = (typeof submissionKinds)[number];
const text = (max = 200) =>
  z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters.')
    .max(max, `Use no more than ${max} characters.`);
const optional = (max = 200) =>
  z.string().trim().max(max).optional().default('');
const phone = z
  .string()
  .trim()
  .min(6, 'Please enter a phone number.')
  .max(30)
  .regex(/^[+\d() .-]+$/, 'Please enter a valid phone number.');
const base = {
  email: z
    .email('Please enter a valid email address.')
    .max(254)
    .transform((value) => value.toLowerCase()),
  consent: z.literal(true, { error: 'Please acknowledge the privacy notice.' }),
  website: z
    .string()
    .max(0, 'Submission could not be accepted.')
    .optional()
    .default(''),
};
const person = { ...base, name: text(120), phone };
export const schemas = {
  contact: z
    .object({
      ...person,
      phone: z
        .union([z.literal(''), phone])
        .optional()
        .default(''),
      subject: text(200),
      message: text(5000),
    })
    .strict(),
  consultations: z
    .object({
      ...person,
      organization: text(),
      category: z.enum([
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
      service: z
        .string()
        .refine(
          (value) => services.some((item) => item.slug === value),
          'Choose a listed service.',
        ),
      challenge: text(5000),
      format: z.enum([
        'In person',
        'Online',
        'Private coaching',
        'Group discussion',
      ]),
      scheduling: optional(300),
      additional: optional(3000),
    })
    .strict(),
  'programme-applications': z
    .object({
      ...person,
      programme: z
        .string()
        .refine(
          (value) => programmes.some((item) => item.slug === value),
          'Choose a listed programme.',
        ),
      participantType: z.enum([
        'Individual',
        'Business owner',
        'Organization representative',
        'Student',
        'Youth group',
      ]),
      organization: optional(),
      background: text(3000),
      motivation: text(3000),
      outcomes: text(3000),
      additional: optional(3000),
    })
    .strict(),
  'event-registrations': z
    .object({ ...person, event: text(150), organization: optional() })
    .strict(),
  newsletter: z.object(base).strict(),
};
export type SubmissionPayload = Record<string, string | boolean>;
export type SubmissionResponse = {
  ok: boolean;
  message: string;
  id?: string;
  errors?: Record<string, string[]>;
};
