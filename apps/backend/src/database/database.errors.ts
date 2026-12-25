import { DatabaseError } from 'pg';

import { PG_UNIQUE_VIOLATION } from './database.constants';

export function isUniqueViolation(cause: unknown, constraint: string): boolean {
  return (
    cause instanceof DatabaseError &&
    cause.code === PG_UNIQUE_VIOLATION &&
    cause.constraint === constraint
  );
}
