// src/migrations/createUsers.ts
import pool from '../config/database'

async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      password VARCHAR(100) NOT NULL,
      login VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `)
  console.log('Tabela users criada')
  await pool.end()
}

createUsersTable()