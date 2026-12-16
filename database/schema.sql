-- Создание таблиц. Запуск: npm run db:setup
-- или: psql -U postgres -d porsche_db -f database/schema.sql

DROP TABLE IF EXISTS test_drives;
DROP TABLE IF EXISTS models;

-- Модели для карточек на сайте
CREATE TABLE models (
  id           SERIAL       PRIMARY KEY,
  name         VARCHAR(100) NOT NULL,
  category     VARCHAR(20)  NOT NULL CHECK (category IN ('911', 'GT', 'electric')),
  badge        VARCHAR(30)  NOT NULL,
  power        INTEGER      NOT NULL CHECK (power > 0),               -- л.с.
  acceleration NUMERIC(3,1) NOT NULL CHECK (acceleration > 0),        -- 0-100 км/ч, сек
  top_speed    INTEGER      NOT NULL CHECK (top_speed > 0),           -- км/ч
  engine       VARCHAR(100) NOT NULL,
  price        INTEGER      NOT NULL CHECK (price > 0),               -- евро
  image        VARCHAR(500),                                          -- путь или ссылка на фото, может быть пустым
  created_at   TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- Заявки на тест-драйв из формы
CREATE TABLE test_drives (
  id          SERIAL       PRIMARY KEY,
  name        VARCHAR(100) NOT NULL CHECK (char_length(name) >= 2),
  email       VARCHAR(150) NOT NULL,
  model       VARCHAR(100) NOT NULL,
  visit_date  DATE         NOT NULL,
  message     TEXT,
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);
