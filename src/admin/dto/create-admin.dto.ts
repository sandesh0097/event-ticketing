import z from 'zod';
import { Role } from '../../generated/prisma/enums.js';

export const createAdminSchema = z.object({
  username: z.string(),
  email: z.string(),
  password: z.string(),
  role: z.enum(Role).default(Role.ADMIN),
});

export type CreateAdminDto = z.infer<typeof createAdminSchema>;