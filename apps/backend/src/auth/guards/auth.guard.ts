import type { Request } from 'express';
import {
  CanActivate,
  Injectable,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { DatabaseService } from '../../database/database.service';
import { publicUserColumns, users } from '../../database/schema';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly databaseService: DatabaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    const { userId } = request.session;
    if (!userId) {
      throw new UnauthorizedException();
    }

    const [user] = await this.databaseService.db
      .select(publicUserColumns)
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user) throw new UnauthorizedException();

    if (user.isBlocked) throw new ForbiddenException();

    request.user = user;

    return true;
  }
}
