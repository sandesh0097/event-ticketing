import { Module } from '@nestjs/common';
import { OrganizerController } from './organizer.controller.js';
import { OrganizerService } from './organizer.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [OrganizerController],
  providers: [OrganizerService],
  exports:[OrganizerService]
})
export class OrganizerModule {}
