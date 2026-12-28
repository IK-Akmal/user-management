import { z } from 'zod';

export const findAllUsersSchema = z.object({
  orderBy: z
    .enum(['name', 'email', 'createdAt', 'status', 'lastLoginAt'])
    .default('lastLoginAt'),
  search: z.string().trim().default(''),
  page: z.coerce.number().int().positive().default(1),
  count: z.coerce.number().int().positive().max(100).default(20),
  order: z.enum(['asc', 'desc']).default('desc'),
});

export const userIdsSchema = z.object({
  userIds: z
    .array(z.uuid().toLowerCase())
    .min(1)
    .refine((ids) => new Set(ids).size === ids.length, {
      message: 'User IDs must be unique',
    }),
});

export type UserIdsDto = z.infer<typeof userIdsSchema>;
export type FindAllUsersDto = z.infer<typeof findAllUsersSchema>;
