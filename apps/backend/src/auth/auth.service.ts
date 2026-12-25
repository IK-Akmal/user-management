import { hash, verify } from 'argon2';
import {
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { and, DrizzleQueryError, eq, sql } from 'drizzle-orm';

import { DatabaseService } from '../database/database.service';
import { users, USERS_EMAIL_UNIQUE_INDEX } from '../database/schema';

import { isUniqueViolation } from '../database/database.errors';
import type { RegisterDto } from './schemas/register.schema';
import type { LoginDto } from './schemas/login.schema';

@Injectable()
export class AuthService {
  constructor(private readonly databaseService: DatabaseService) {}

  private async updateLastLoginTime(userId: string) {
    const [user] = await this.databaseService.db
      .update(users)
      .set({ lastLoginAt: new Date() })
      .where(and(eq(users.id, userId), eq(users.isBlocked, false)))
      .returning();

    if (!user) {
      throw new UnauthorizedException();
    }

    const { passwordHash: _, ...publicData } = user;

    return publicData;
  }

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

  public async login(dto: LoginDto) {
    const { email, password } = dto;

    const [user] = await this.databaseService.db
      .select({
        id: users.id,
        passwordHash: users.passwordHash,
        isBlocked: users.isBlocked,
      })
      .from(users)
      .where(eq(sql`lower(${users.email})`, email))
      .limit(1);

    if (!user || !(await verify(user.passwordHash, password)))
      throw new UnauthorizedException('Invalid email or password');

    if (user.isBlocked) throw new ForbiddenException('user blocked');

    return this.updateLastLoginTime(user.id);
  }
}
