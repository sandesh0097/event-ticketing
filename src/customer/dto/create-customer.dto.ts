import z from 'zod';
import { Role } from '../../generated/prisma/enums.js';

export const createCustomerSchema = z.object({
  username: z.string(),
  email: z.string(),
  password: z.string(),
  role: z.enum(Role).default(Role.CUSTOMER),
  phone: z.coerce.string(),
});

export type CreateCustomerDto = z.infer<typeof createCustomerSchema>;
