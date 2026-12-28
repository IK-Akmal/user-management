import { hash, verify } from 'argon2';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { and, DrizzleQueryError, eq, gt, sql } from 'drizzle-orm';
import { waitUntil } from '@vercel/functions';

import { DatabaseService } from '../database/database.service';
import {
  emailVerificationTokens,
  publicUserColumns,
  users,
  USERS_EMAIL_UNIQUE_INDEX,
} from '../database/schema';
import { isUniqueViolation } from '../database/database.errors';
import { MailService } from '../mail/mail.service';

import { EmailVerificationService } from './email-verification.service';
import type { RegisterDto } from './schemas/register.schema';
import type { LoginDto } from './schemas/login.schema';
import type { VerifyEmailDto } from './schemas/verify-email.schema';

@Injectable()
export class AuthService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly emailVerificationService: EmailVerificationService,
    private readonly mailService: MailService,
  ) {}

  private async updateLastLoginTime(userId: string) {
    const [user] = await this.databaseService.db
      .update(users)
      .set({ lastLoginAt: new Date() })
      .where(and(eq(users.id, userId), eq(users.isBlocked, false)))
      .returning(publicUserColumns);

    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }

  public async register(dto: RegisterDto) {
    const { name, email, password } = dto;

    try {
      const passwordHash = await hash(password);
      const { token, tokenHash, expiresAt } =
        this.emailVerificationService.createToken();

      const user = await this.databaseService.db.transaction(async (tx) => {
        const [createdUser] = await tx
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

        await tx.insert(emailVerificationTokens).values({
          userId: createdUser.id,
          tokenHash,
          expiresAt,
        });

        return createdUser;
      });

      waitUntil(this.mailService.sendVerificationEmail(user.email, token));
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

  public async verifyEmail(dto: VerifyEmailDto) {
    const tokenHash = this.emailVerificationService.hashToken(dto.token);

    await this.databaseService.db.transaction(async (tx) => {
      const [token] = await tx
        .delete(emailVerificationTokens)
        .where(
          and(
            eq(emailVerificationTokens.tokenHash, tokenHash),
            gt(emailVerificationTokens.expiresAt, new Date()),
          ),
        )
        .returning({
          userId: emailVerificationTokens.userId,
        });

      if (!token) {
        throw new BadRequestException('Invalid or expired token');
      }

      const now = new Date();
      const { userId } = token;

      await tx
        .update(users)
        .set({
          emailVerifiedAt: now,
        })
        .where(eq(users.id, userId));
    });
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
