import { Pool } from 'pg';

import { env } from '../config/env.js';
import { log } from '../logger.js';

export const pool = new Pool({
  connectionString: env.DB_URL
});

export async function verifyDatabaseConnection(): Promise<void> {
  try {
    await pool.query('select 1');
    log('info', 'Database connection verified');
  } catch (error) {
    log('error', 'Database connection failed', {
      error: error instanceof Error ? error.message : 'unknown_error'
    });
    throw new Error('Unable to connect to database. Check DB_URL and database availability.');
  }
}
