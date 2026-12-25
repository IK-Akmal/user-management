import { z } from 'zod';
import { registerSchema } from './register.schema';

export const loginSchema = registerSchema.pick({
  email: true,
  password: true,
});

export type LoginDto = z.infer<typeof loginSchema>;
