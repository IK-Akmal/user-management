import {
  asc,
  count as countRows,
  desc,
  ilike,
  inArray,
  isNull,
  or,
  sql,
  type SQL,
} from 'drizzle-orm';
import { Injectable, NotFoundException } from '@nestjs/common';

import { DatabaseService } from '../database/database.service';
import { publicUserColumns, users } from '../database/schema';

import type { FindAllUsersDto, UserIdsDto } from './schemas';

const sortColumns = {
  ...publicUserColumns,
  status: sql`case
    when ${users.isBlocked} then 1
    when ${users.emailVerifiedAt} is null then 2
    else 0
  end`,
};

const countWhere = (condition?: SQL) =>
  condition
    ? sql`count(*) filter (where ${condition})`.mapWith(Number)
    : countRows();

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  private matches(search: string) {
    if (!search) return undefined;
    const pattern = '%' + search.replace(/[\\%_]/g, '\\$&') + '%';
    return or(ilike(users.name, pattern), ilike(users.email, pattern));
  }

  public findAll({ count, order, orderBy, page, search }: FindAllUsersDto) {
    const where = this.matches(search);
    const sort = { asc, desc }[order](sortColumns[orderBy]);

    return this.databaseService.db.transaction(
      async (db) => {
        const foundUsers = await db
          .select(publicUserColumns)
          .from(users)
          .where(where)
          .orderBy(sql`${sort} NULLS LAST`, asc(users.id))
          .limit(count)
          .offset((page - 1) * count);

        const [stats] = await db
          .select({
            total: countWhere(where),
            unverified: countWhere(isNull(users.emailVerifiedAt)),
          })
          .from(users);

        return {
          foundUsers,
          meta: {
            ...stats,
            page,
            count,
            totalPages: Math.ceil(stats.total / count),
          },
        };
      },
      { isolationLevel: 'repeatable read', accessMode: 'read only' },
    );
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
