import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { AuthService } from './auth.service.js';
import { type LoginUserDto, loginUserSchema } from './dto/login-user.dto.js';
import {
  createOrganizerSchema,
  type CreateOrganizerDto,
} from '../organizer/dto/create-organizer.dto.js';
import { OrganizerService } from '../organizer/organizer.service.js';
import {
  createCustomerSchema,
  type CreateCustomerDto,
} from '../customer/dto/create-customer.dto.js';
import { CustomerService } from '../customer/customer.service.js';
import {
  createAdminSchema,
  type CreateAdminDto,
} from '../admin/dto/create-admin.dto.js';
import { AdminService } from '../admin/admin.service.js';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private organizerService: OrganizerService,
    private customerService: CustomerService,
    private adminService: AdminService,
  ) {}

  @Post('login')
  @UsePipes(new ZodValidationPipe(loginUserSchema))
  async login(@Body() loginUserDto: LoginUserDto) {
    const { user, token } = await this.authService.loginUser(loginUserDto);
    return {
      user,
      accessToken: token,
    };
  }

  @Post('signup/admin')
  @UsePipes(new ZodValidationPipe(createAdminSchema))
  async signupAdmin(@Body() createAdminDto: CreateAdminDto) {
    const user = await this.adminService.createUser(createAdminDto);
    return user;
  }

  @Post('signup/organizer')
  @UsePipes(new ZodValidationPipe(createOrganizerSchema))
  async signupOrganizer(@Body() createOrgnizerDto: CreateOrganizerDto) {
    const user = await this.organizerService.createUser(createOrgnizerDto);
    return user;
  }

  @Post('signup/customer')
  @UsePipes(new ZodValidationPipe(createCustomerSchema))
  async signupCustomer(@Body() createCustomerDto: CreateCustomerDto) {
    const user = await this.customerService.createUser(createCustomerDto);
    return user;
  }
}
