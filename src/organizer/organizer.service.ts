import { ConflictException, Injectable } from '@nestjs/common';
import { CreateOrganizerDto } from './dto/create-organizer.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import bcrypt from 'bcrypt';

@Injectable()
export class OrganizerService {
  constructor(private prisma: PrismaService) {}
  async createUser(dto: CreateOrganizerDto) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(dto.password, saltRounds);

    try {
      return await this.prisma.user.create({
        data: {
          username: dto.username,
          email: dto.email,
          password: hashedPassword,
          role: dto.role,
          organizer: {
            create: {
              phone: dto.phone,
            },
          },
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email already used');
      }
      throw error;
    }
  }
}
