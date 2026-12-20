import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { Role } from '../generated/prisma/enums.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { RolesGuard } from '../common/guards/roles.guard.js';

@Controller('events')
export class EventController {
  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.ORGANIZER)
  async create() {
    return {
      message: 'event details',
    };
  }
}
