// Подключение к PostgreSQL. Настройки и пароль берутся из файла .env.
require("dotenv").config({ quiet: true });
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Без этого обработчика сервер падает, если база отключилась.
pool.on("error", (error) => {
  console.error("Потеряно соединение с базой данных:", error.message);
});

module.exports = pool;
