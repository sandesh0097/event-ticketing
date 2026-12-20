import z from 'zod';
import { EventState } from '../../generated/prisma/enums.js';

export const createEventSchema = z.object({
  title: z.string(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  venue: z.coerce.date(),
  state: z.enum(EventState),
});

export type CreateEventDto = z.infer<typeof createEventSchema>;
