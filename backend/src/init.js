import { pool } from './db.js'

// Creates the tables and adds sample data the first time the server starts.
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bikes (
      id             SERIAL PRIMARY KEY,
      name           TEXT NOT NULL,
      category       TEXT NOT NULL,
      price_per_hour NUMERIC(6, 2) NOT NULL
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rentals (
      id         SERIAL PRIMARY KEY,
      user_id    INTEGER NOT NULL,
      bike_id    INTEGER NOT NULL REFERENCES bikes(id),
      hours      INTEGER NOT NULL CHECK (hours > 0),
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `)

  // Supabase exposes public tables through its own web API. Turn on row level security so only this API reads them.
  await pool.query('ALTER TABLE bikes ENABLE ROW LEVEL SECURITY')
  await pool.query('ALTER TABLE rentals ENABLE ROW LEVEL SECURITY')

  const { rows } = await pool.query('SELECT COUNT(*)::int AS n FROM bikes')
  if (rows[0].n === 0) {
    await pool.query(`
      INSERT INTO bikes (name, category, price_per_hour) VALUES
        ('Harbour Cruiser', 'city', 8.00),
        ('Trail Hopper', 'mountain', 12.00),
        ('Road Runner', 'road', 10.00)
    `)
    // Rental #1: member 7 rented the Harbour Cruiser for 2 hours.
    await pool.query(`INSERT INTO rentals (user_id, bike_id, hours) VALUES (7, 1, 2)`)
  }
  console.log('Database ready')
}
