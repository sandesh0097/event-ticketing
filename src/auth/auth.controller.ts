import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { type CreateUserDto, createUserSchema } from './dto/create-user.dto.js';
import { AuthService } from './auth.service.js';

@Controller('users')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async create(@Body() createUserDto: CreateUserDto) {
    const user = this.authService.createUser(createUserDto);
    return user;
  }

  

}

