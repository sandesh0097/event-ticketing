import z from 'zod';
import { Role } from '../../generated/prisma/enums.js';

export const createOrganizerSchema = z.object({
  username: z.string(),
  email: z.string(),
  password: z.string(),
  role: z.enum(Role).default(Role.ORGANIZER),
  phone: z.coerce.string(),
});

export type CreateOrganizerDto = z.infer<typeof createOrganizerSchema>;
