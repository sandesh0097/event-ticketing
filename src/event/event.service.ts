import { Injectable } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class EventService {
  constructor(private prisma: PrismaService) {}

  async createEvent(createEventDto: CreateEventDto, organizerId: number) {
    return await this.prisma.event.create({
      data: { ...createEventDto, organizerId },
    });
  }
}
