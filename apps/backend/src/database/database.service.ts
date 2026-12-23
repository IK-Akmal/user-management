import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import { getDatabaseConfig } from '../config/database.config';
import * as schema from './schema';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool = new Pool(getDatabaseConfig());
  public readonly db = drizzle(this.pool, { schema });

  async onModuleDestroy() {
    await this.pool.end();
  }
}
