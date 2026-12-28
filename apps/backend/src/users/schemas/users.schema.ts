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

export const selectionSchema = findAllUsersSchema.pick({ search: true });

export const MAX_USER_IDS = 13_442;

export const userIdsSchema = z.object({
  userIds: z.array(z.uuid().toLowerCase()).min(1).max(MAX_USER_IDS),
});

export type SelectionDto = z.infer<typeof selectionSchema>;
export type UserIdsDto = z.infer<typeof userIdsSchema>;
export type FindAllUsersDto = z.infer<typeof findAllUsersSchema>;
