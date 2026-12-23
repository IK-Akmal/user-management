import { config } from 'dotenv';
import { resolve } from 'node:path';
import { defineConfig } from 'drizzle-kit';

import { getDatabaseConfig } from './src/config/database.config';

config({
  path: resolve(__dirname, '../../.env'),
});

export default defineConfig({
  out: './drizzle',
  schema: './src/database/schema/index.ts',
  dialect: 'postgresql',
  dbCredentials: getDatabaseConfig(),
});
