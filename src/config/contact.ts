import 'server-only';
import { z } from 'zod';
export const contact = {
  location: 'Malakia, Juba, South Sudan',
  email: z.email().safeParse(process.env.CONTACT_EMAIL).success
    ? process.env.CONTACT_EMAIL
    : undefined,
  phone:
    process.env.CONTACT_PHONE &&
    /^\+\d[\d ()-]{6,24}$/.test(process.env.CONTACT_PHONE)
      ? process.env.CONTACT_PHONE
      : undefined,
};
