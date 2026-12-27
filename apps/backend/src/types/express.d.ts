import type { PublicUser } from '../database/schema';

declare module 'express' {
  interface Request {
    user?: PublicUser;
  }
}
