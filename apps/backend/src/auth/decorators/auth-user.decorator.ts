import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import type { PublicUser } from '../../database/schema';

export const AuthUser = createParamDecorator(
  (_: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<{ user: PublicUser }>().user,
);
