import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  type CreateUserDto,
  createUserSchema,
} from '../user/dto/create-user.dto.js';
import { AuthService } from './auth.service.js';
import { type LoginUserDto, loginUserSchema } from './dto/login-user.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async signup(@Body() createUserDto: CreateUserDto) {
    const user = this.authService.createUser(createUserDto);
    return user;
  }

  @Post('login')
  @UsePipes(new ZodValidationPipe(loginUserSchema))
  async login(@Body() loginUserDto: LoginUserDto) {
    const token = await this.authService.loginUser(loginUserDto);
    return {
      accessToken: token,
    };
  }
}
