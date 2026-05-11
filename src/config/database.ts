import pg from 'pg'

const { Pool } = pg

 const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'Pedro95590',
  database: 'mydb'
})


export default pool