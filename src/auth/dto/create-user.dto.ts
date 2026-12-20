import { email, z } from 'zod';
import { Role } from '../../generated/prisma/enums.js';

export const createUserSchema = z.object({
  username: z.string(),
  email: z.string(),
  password: z.string(),
  role: z.enum(Role),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
