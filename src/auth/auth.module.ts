import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { OrganizerModule } from '../organizer/organizer.module.js';
import { CustomerModule } from '../customer/customer.module.js';
import { AdminModule } from '../admin/admin.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [
    ConfigModule.forRoot(),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1h' },
    }),
    PrismaModule,
    OrganizerModule,
    CustomerModule,
    AdminModule
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
