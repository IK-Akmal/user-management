import { z } from 'zod';
import type { SessionOptions } from 'express-session';

const sessionSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  SESSION_SECRET: z.hex().length(64),
  SESSION_MAX_AGE: z.coerce.number().int().positive(),
});

export const SESSION_COOKIE_NAME = 'sid';

export const getSessionConfig = (): SessionOptions => {
  const env = sessionSchema.parse(process.env);

  return {
    name: SESSION_COOKIE_NAME,
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: env.SESSION_MAX_AGE,
    },
  };
};
