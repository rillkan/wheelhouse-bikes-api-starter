import 'dotenv/config'
import pg from 'pg'

// Supabase needs an SSL connection. A local Postgres (localhost) does not.
const url = process.env.DATABASE_URL
const isLocal = !url || /localhost|127\.0\.0\.1/.test(url)

export const pool = new pg.Pool({
  connectionString: url,
  ssl: isLocal ? false : { rejectUnauthorized: false },
})
