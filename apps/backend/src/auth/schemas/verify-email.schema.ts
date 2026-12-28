import { z } from 'zod';

export const verifyEmailSchema = z.object({
  token: z.hex().length(64),
});

export type VerifyEmailDto = z.infer<typeof verifyEmailSchema>;
