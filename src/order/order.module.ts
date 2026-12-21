import { Module } from '@nestjs/common';
import { OrderController } from './order.controller.js';
import { OrderService } from './order.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { EventModule } from '../event/event.module.js';

@Module({
  imports: [PrismaModule, EventModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
