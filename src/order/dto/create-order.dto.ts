import z from 'zod';
import { TicketState } from '../../generated/prisma/enums.js';

export const createOrderSchema = z.object({
  state: z.enum(TicketState).default(TicketState.PENDING),
  quantity: z.number(),
  eventId: z.number(),
});

export type CreateOrderDto = z.infer<typeof createOrderSchema>;
