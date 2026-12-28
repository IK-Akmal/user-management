import { z } from 'zod';

const emailVerificationSchema = z.object({
  EMAIL_VERIFICATION_TTL_MS: z.coerce.number().int().positive(),
});

export const getEmailVerificationConfig = () => {
  const env = emailVerificationSchema.parse(process.env);

  return { ttlMs: env.EMAIL_VERIFICATION_TTL_MS };
};
