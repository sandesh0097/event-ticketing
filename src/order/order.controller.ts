import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { Role } from '../generated/prisma/enums.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import {
  type CreateOrderDto,
  createOrderSchema,
} from './dto/create-order.dto.js';
import { OrderService } from './order.service.js';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @UsePipes(new ZodValidationPipe(createOrderSchema))
  @Roles(Role.CUSTOMER)
  async create(@Body() createOrderDto: CreateOrderDto, @Request() req: any) {
    const order = await this.orderService.createOrder(
      createOrderDto,
      req.user.id,
    );
    return order;
  }

  @Patch(':id/pay')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.CUSTOMER)
  async payment(@Param('id', ParseIntPipe) id: number) {
    const data = await this.orderService.paymentEsewa(id);
    return {
      data,
      message: 'Payment successfull',
    };
  }

  @Patch(':id/cancel')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.CUSTOMER)
  async cancel(@Param('id', ParseIntPipe) id: number) {
    const data = await this.orderService.cancelPayment(id);
    return {
      data,
      message: 'payment cancelled successfully',
    };
  }
}
