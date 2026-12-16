// Сервер Express: отдаёт сайт из папки public и отвечает на запросы /api.
// Запуск: npm start, адрес http://localhost:3000
require("dotenv").config({ quiet: true });
const path = require("path");
const express = require("express");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

const CATEGORIES = ["911", "GT", "electric"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Проверка данных

// Возвращает строку без пробелов по краям или "", если поле не строка.
function getText(value) {
  return typeof value === "string" ? value.trim() : "";
}

// Возвращает целое число больше 0 или null.
function getPositiveInteger(value) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}

// Сегодняшняя дата в виде ГГГГ-ММ-ДД.
function getTodayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Проверяет, что дата существует (2026-02-31 не пройдёт).
function isRealDate(text) {
  if (!DATE_PATTERN.test(text)) {
    return false;
  }
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}

// Ошибку пишем в терминал, посетителю отправляем короткий ответ с кодом 500.
function sendServerError(res, error) {
  console.error("Ошибка базы данных:", error);
  res.status(500).json({ error: "Ошибка сервера. Попробуйте позже." });
}

// Модели

// GET /api/models: все модели
app.get("/api/models", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, category, badge, power, acceleration::float AS acceleration,
              top_speed, engine, price, image
         FROM models
        ORDER BY id`
    );
    res.status(200).json(result.rows);
  } catch (error) {
    sendServerError(res, error);
  }
});

// POST /api/models: добавить модель
app.post("/api/models", async (req, res) => {
  const body = req.body || {};
  const name = getText(body.name);
  const category = getText(body.category);
  const badge = getText(body.badge);
  const engine = getText(body.engine);
  const image = getText(body.image);
  const power = getPositiveInteger(body.power);
  const topSpeed = getPositiveInteger(body.top_speed);
  const price = getPositiveInteger(body.price);
  const acceleration = Number(body.acceleration);

  if (name === "") {
    return res.status(400).json({ error: "Введите название модели" });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: "Название — не длиннее 100 символов" });
  }
  if (!CATEGORIES.includes(category)) {
    return res.status(400).json({ error: "Категория должна быть 911, GT или electric" });
  }
  if (badge === "" || badge.length > 30) {
    return res.status(400).json({ error: "Укажите метку (до 30 символов)" });
  }
  if (power === null) {
    return res.status(400).json({ error: "Мощность — целое число больше 0" });
  }
  if (!(acceleration > 0 && acceleration < 100)) {
    return res.status(400).json({ error: "Разгон — число от 0 до 100 секунд" });
  }
  if (topSpeed === null) {
    return res.status(400).json({ error: "Макс. скорость — целое число больше 0" });
  }
  if (engine === "" || engine.length > 100) {
    return res.status(400).json({ error: "Укажите двигатель (до 100 символов)" });
  }
  if (price === null) {
    return res.status(400).json({ error: "Цена — целое число больше 0" });
  }
  if (image.length > 500) {
    return res.status(400).json({ error: "Ссылка на фото — не длиннее 500 символов" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO models (name, category, badge, power, acceleration, top_speed, engine, price, image)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, name, category, badge, power, acceleration::float AS acceleration,
                 top_speed, engine, price, image`,
      [name, category, badge, power, acceleration, topSpeed, engine, price, image || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    sendServerError(res, error);
  }
});

// DELETE /api/models/:id: удалить модель
app.delete("/api/models/:id", async (req, res) => {
  const id = getPositiveInteger(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "Id должен быть целым числом больше 0" });
  }

  try {
    const result = await pool.query("DELETE FROM models WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Модель не найдена" });
    }
    res.status(204).end();
  } catch (error) {
    sendServerError(res, error);
  }
});

// Заявки на тест-драйв

// POST /api/test-drives: сохранить заявку из формы
app.post("/api/test-drives", async (req, res) => {
  const body = req.body || {};
  const name = getText(body.name);
  const email = getText(body.email);
  const model = getText(body.model);
  const visitDate = getText(body.visit_date);
  const message = getText(body.message);

  if (name === "") {
    return res.status(400).json({ error: "Введите имя" });
  }
  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: "Имя должно содержать от 2 до 100 символов" });
  }
  if (email === "") {
    return res.status(400).json({ error: "Введите email" });
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 150) {
    return res.status(400).json({ error: "Email указан неверно" });
  }
  if (model === "" || model.length > 100) {
    return res.status(400).json({ error: "Выберите модель" });
  }
  if (!isRealDate(visitDate)) {
    return res.status(400).json({ error: "Укажите дату визита (ГГГГ-ММ-ДД)" });
  }
  if (visitDate < getTodayString()) {
    return res.status(400).json({ error: "Дата визита не может быть в прошлом" });
  }
  if (message.length > 1000) {
    return res.status(400).json({ error: "Сообщение — не длиннее 1000 символов" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO test_drives (name, email, model, visit_date, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, model, to_char(visit_date, 'YYYY-MM-DD') AS visit_date,
                 message, created_at`,
      [name, email, model, visitDate, message || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    sendServerError(res, error);
  }
});

// GET /api/test-drives: все заявки, новые сверху
app.get("/api/test-drives", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, model, to_char(visit_date, 'YYYY-MM-DD') AS visit_date,
              message, created_at
         FROM test_drives
        ORDER BY created_at DESC`
    );
    res.status(200).json(result.rows);
  } catch (error) {
    sendServerError(res, error);
  }
});

// Ошибки

// Неизвестный адрес /api: 404
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

// Неверный JSON в запросе: 400, другие ошибки: 500
app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Тело запроса должно быть корректным JSON" });
  }
  console.error("Ошибка сервера:", error);
  res.status(500).json({ error: "Ошибка сервера. Попробуйте позже." });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
