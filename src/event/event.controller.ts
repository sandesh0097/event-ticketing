import {
  Body,
  Controller,
  Get,
  Post,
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
    console.log(createEventDto)
    const event = await this.eventService.createEvent(
      createEventDto,
      req.user.id,
    );
    return event;
  }
}
