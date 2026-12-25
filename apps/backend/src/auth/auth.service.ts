import { hash } from 'argon2';
import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DrizzleQueryError } from 'drizzle-orm';

import { DatabaseService } from '../database/database.service';
import { users, USERS_EMAIL_UNIQUE_INDEX } from '../database/schema';

import { isUniqueViolation } from '../database/database.errors';
import type { RegisterDto } from './schemas/register.schema';

@Injectable()
export class AuthService {
  constructor(private readonly databaseService: DatabaseService) {}

  public async register(dto: RegisterDto) {
    const { name, email, password } = dto;

    try {
      const passwordHash = await hash(password);

      const [user] = await this.databaseService.db
        .insert(users)
        .values({
          email,
          name,
          passwordHash,
        })
        .returning({
          id: users.id,
          name: users.name,
          email: users.email,
        });

      return user;
    } catch (error) {
      if (!(error instanceof DrizzleQueryError)) {
        throw error;
      }

      if (isUniqueViolation(error.cause, USERS_EMAIL_UNIQUE_INDEX)) {
        throw new ConflictException('Email already registered');
      }

      throw new InternalServerErrorException();
    }
  }
}
