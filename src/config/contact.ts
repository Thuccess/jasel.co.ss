import 'server-only';
import { z } from 'zod';
const whatsapp = '+211 924 130 882';
export const contact = {
  location: 'Malakia, Juba, South Sudan',
  whatsapp,
  whatsappUrl: `https://wa.me/${whatsapp.replace(/\D/g, '')}`,
  email: z.email().safeParse(process.env.CONTACT_EMAIL).success
    ? process.env.CONTACT_EMAIL
    : undefined,
  phone:
    process.env.CONTACT_PHONE &&
    /^\+\d[\d ()-]{6,24}$/.test(process.env.CONTACT_PHONE)
      ? process.env.CONTACT_PHONE
      : undefined,
};
