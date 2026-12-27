import type { Request } from 'express';
import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

import type { PublicUser } from '../../database/schema';

export const AuthUser = createParamDecorator(
  (_: unknown, context: ExecutionContext): PublicUser => {
    const request = context.switchToHttp().getRequest<Request>();

    const user = request.user;

    if (!user) throw new UnauthorizedException();

    return user;
  },
);
