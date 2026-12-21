import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { EventModule } from './event/event.module.js';
import { UserModule } from './user/user.module.js';
import { OrganizerModule } from './organizer/organizer.module.js';
import { AdminModule } from './admin/admin.module.js';
import { CustomerModule } from './customer/customer.module.js';


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AuthModule, EventModule, UserModule, OrganizerModule, AdminModule, CustomerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
