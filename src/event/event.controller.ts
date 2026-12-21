import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
  Request,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { Role } from '../generated/prisma/enums.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  type CreateEventDto,
  createEventSchema,
} from './dto/create-event.dto.js';
import { EventService } from './event.service.js';

@Controller('events')
export class EventController {
  constructor(private eventService: EventService) {}

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @UsePipes(new ZodValidationPipe(createEventSchema))
  @Roles(Role.ORGANIZER)
  async create(@Body() createEventDto: CreateEventDto, @Request() req: any) {
    const event = await this.eventService.createEvent(
      createEventDto,
      req.user.id,
    );
    return event;
  }

  @Get('upcoming')
  @UseGuards(AuthGuard)
  async fetchUpcomingEvents() {
    const events = await this.eventService.getUpcomigEvents();
    return events;
  }

  @Get('search')
  @UseGuards(AuthGuard)
  async search(@Query('q') q: string) {
    if (!q) {
      return;
    }

    const results = await this.eventService.searchEvents(q);
    return results;
  }

  @Get(':state')
  @UseGuards(AuthGuard)
  async fetchByState(
    @Param('state') state: 'draft' | 'published' | 'completed' | 'cancelled',
  ) {
    const events = await this.eventService.getEventByState(state);
    if (!events) {
      throw new NotFoundException('Events not found');
    }

    return events;
  }
}
