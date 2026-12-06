import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import Database from 'better-sqlite3';
import { drizzle, type BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import * as schema from '../db/schema';

let db: BetterSQLite3Database<typeof schema> | undefined;

export function useDb() {
  if (!db) {
    const { databaseUrl } = useRuntimeConfig();

    mkdirSync(dirname(databaseUrl), { recursive: true });

    const sqlite = new Database(databaseUrl);
    sqlite.pragma('journal_mode = WAL');
    sqlite.pragma('foreign_keys = ON');

    db = drizzle(sqlite, { schema });
  }

  return db;
}
