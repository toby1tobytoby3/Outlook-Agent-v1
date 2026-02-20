import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { Pool } from 'pg';

import { env } from '../src/config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const migrationsDir = path.resolve(__dirname, '../migrations');

async function runMigrations() {
  const pool = new Pool({ connectionString: env.DB_URL });
  const client = await pool.connect();

  try {
    await client.query(`
      create table if not exists schema_migrations (
        id text primary key,
        executed_at timestamptz not null default now()
      );
    `);

    const files = (await readdir(migrationsDir))
      .filter((fileName) => fileName.endsWith('.sql'))
      .sort();

    for (const fileName of files) {
      const existing = await client.query('select id from schema_migrations where id = $1', [fileName]);
      if (existing.rowCount && existing.rowCount > 0) {
        continue;
      }

      const sql = await readFile(path.join(migrationsDir, fileName), 'utf8');
      await client.query('begin');
      await client.query(sql);
      await client.query('insert into schema_migrations (id) values ($1)', [fileName]);
      await client.query('commit');
      console.log(JSON.stringify({ level: 'info', message: 'Applied migration', migration: fileName }));
    }
  } catch (error) {
    await client.query('rollback');
    console.error(
      JSON.stringify({
        level: 'error',
        message: 'Migration failed',
        error: error instanceof Error ? error.message : 'unknown_error'
      })
    );
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

void runMigrations();
