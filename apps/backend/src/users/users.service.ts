import { asc, desc, inArray, isNull, sql } from 'drizzle-orm';
import { Injectable, NotFoundException } from '@nestjs/common';

import { DatabaseService } from '../database/database.service';
import { publicUserColumns, users } from '../database/schema';

import type { FindAllUsersDto, UserIdsDto } from './schemas';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  public async findAll(dto: FindAllUsersDto) {
    const { count, order, orderBy, page } = dto;

    const offset = (page - 1) * count;

    const orderMap = {
      desc,
      asc,
    };

    const sort = orderMap[order](users[orderBy]);

    const [foundUsers, total] = await Promise.all([
      this.databaseService.db
        .select(publicUserColumns)
        .from(users)
        .limit(count)
        .offset(offset)
        .orderBy(sql`${sort} NULLS LAST`, asc(users.id)),
      this.databaseService.db.$count(users),
    ]);

    return {
      foundUsers,
      meta: {
        total,
        page,
        count,
        totalPages: Math.ceil(total / count),
      },
    };
  }

  public async removeUsers(dto: UserIdsDto) {
    const { userIds } = dto;

    await this.databaseService.db
      .delete(users)
      .where(inArray(users.id, userIds));
  }

  public async setBlockedStatus(userIds: string[], isBlocked: boolean) {
    await this.databaseService.db.transaction(async (tx) => {
      const result = await tx
        .update(users)
        .set({ isBlocked })
        .where(inArray(users.id, userIds));

      if (result.rowCount !== userIds.length) {
        throw new NotFoundException('User not found');
      }
    });
  }

  public async removeUnverifiedUsers() {
    await this.databaseService.db
      .delete(users)
      .where(isNull(users.emailVerifiedAt));
  }
}
