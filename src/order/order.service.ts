import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { EventService } from '../event/event.service.js';

@Injectable()
export class OrderService {
  constructor(
    private prisma: PrismaService,
    private eventService: EventService,
  ) {}

  async createOrder(dto: CreateOrderDto, userId: number) {
    const totalTickets = await this.eventService.getTotalTickets(dto.eventId);
    if (totalTickets < dto.quantity) {
      throw new ConflictException('Tickets are unavailable');
    }
    return await this.prisma.ticket.create({
      data: {
        ...dto,
        userId: userId,
      },
    });
  }

  async paymentEsewa(orderId: number) {
    // TODO: Esewa integration

    const order = await this.prisma.ticket.update({
      where: {
        id: orderId,
      },
      data: {
        state: 'PAID',
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async cancelPayment(orderId: number) {
    const order = await this.prisma.ticket.findFirst({
      where: { id: orderId },
      include: { event: true },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const diffMs = order.event.startTime.getTime() - new Date().getTime();
    const hoursLeft = Math.floor(diffMs / (1000 * 60 * 60));

    if (hoursLeft < 24) {
      throw new ConflictException('Tickets cannot be cancelled');
    }

    const canceledOrder = await this.prisma.ticket.update({
      where: { id: orderId },
      data: { state: 'CANCELLED' },
    });

    return canceledOrder;
  }
}
