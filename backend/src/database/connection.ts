import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

let connection: ReturnType<typeof drizzle> | null = null;

export const getDrizzleConnection = () => {
  if (!connection) {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    connection = drizzle(pool, { schema });
  }

  return connection;
};

export type DrizzleDB = ReturnType<typeof getDrizzleConnection>;
