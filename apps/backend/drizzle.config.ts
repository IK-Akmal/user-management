import './src/config/load-env';

import { defineConfig } from 'drizzle-kit';
import { getDatabaseConfig } from './src/config/database.config';

export default defineConfig({
  out: './drizzle',
  schema: './src/database/schema/index.ts',
  dialect: 'postgresql',
  dbCredentials: getDatabaseConfig(),
});
