import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { EventState } from '../generated/prisma/enums.js';

@Injectable()
export class EventService {
  constructor(private prisma: PrismaService) {}

  async createEvent(createEventDto: CreateEventDto, organizerId: number) {
    return await this.prisma.event.create({
      data: { ...createEventDto, organizerId },
    });
  }

  async getEventByState(
    state: 'draft' | 'published' | 'completed' | 'cancelled',
  ) {
    return await this.prisma.event.findMany({
      where: {
        state: state.toUpperCase() as EventState,
      },
    });
  }

  async getUpcomigEvents() {
    return await this.prisma.event.findMany({
      where: {
        state: 'PUBLISHED',
        startTime: { gt: new Date() },
      },
    });
  }

  async searchEvents(q: string) {
    const results = await this.prisma.event.findMany({
      where: {
        title: { contains: q, mode: 'insensitive' },
      },
    });

    return results;
  }

  async getTotalTickets(eventId: number) {
    const event = await this.prisma.event.findUnique({
      where: {
        id: eventId,
      },
    });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    return event.totalTickets;
  }
}
