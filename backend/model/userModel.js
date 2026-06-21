import { pool } from "../database/db.js"

export async function createUser(name, email, password) {
  const [result] = await pool.query(
    'INSERT INTO customers (name, email, password) VALUES (?, ?, ?)',
    [name, email, password]
  )

  return result
}

export async function findUserByEmail(email) {
  const [rows] = await pool.query(
    'SELECT * FROM customers WHERE email = ?',
    [email]
  )

  return rows[0]
}