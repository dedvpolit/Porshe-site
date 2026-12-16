// Создаёт таблицы заново и заполняет их: schema.sql, потом seed.sql.
// Запуск: npm run db:setup
const fs = require("fs");
const path = require("path");
const pool = require("../db");

async function runFile(fileName) {
  const sql = fs.readFileSync(path.join(__dirname, fileName), "utf8");
  await pool.query(sql);
  console.log(`✔ ${fileName} выполнен`);
}

async function setup() {
  try {
    await runFile("schema.sql");
    await runFile("seed.sql");
    console.log("База данных готова.");
  } catch (error) {
    console.error("Ошибка при создании базы:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

setup();
