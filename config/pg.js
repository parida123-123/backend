import pg from "pg";
const { Pool } = pg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "student",
  password: "12345678",
  port: 5432,
});

export default pool;
