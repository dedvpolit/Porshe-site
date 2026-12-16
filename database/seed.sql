-- Начальные данные: 11 моделей и 6 заявок. Запускать после schema.sql.

INSERT INTO models (name, category, badge, power, acceleration, top_speed, engine, price, image) VALUES
  ('Porsche 911 S/T',               '911',      'Эксклюзив', 525, 3.7, 300, '4.0L Atmospheric Flat-6', 434510, 'images/911-st.jpg'),
  ('Porsche 911 Turbo',             '911',      'Флагман',   580, 2.8, 320, '3.8L Twin-Turbo Flat-6',  294112, 'images/911-turbo.jpg'),
  ('Porsche 911 Carrera S',         '911',      'Классика',  450, 3.7, 308, '3.0L Twin-Turbo Flat-6',  189060, 'images/911-carrera-s.jpg'),
  ('Porsche 911 Turbo S',           '911',      'Топ',       650, 2.7, 330, '3.8L Twin-Turbo Flat-6',  258000, 'images/911-turbo-s.jpg'),
  ('Porsche 911 Turbo S Cabriolet', '911',      'Кабриолет', 650, 2.8, 330, '3.8L Twin-Turbo Flat-6',  273000, 'images/911-turbo-s-cabriolet.jpg'),
  ('Porsche 911 GT3 Touring',       'GT',       'GT',        510, 3.4, 318, '4.0L Atmospheric Flat-6', 205000, 'images/911-gt3-touring.jpg'),
  ('Porsche 911 GT3 RS',            'GT',       'Трек',      525, 3.2, 296, '4.0L Atmospheric Flat-6', 241000, 'images/911-gt3-rs.jpg'),
  ('Porsche 718 Cayman GT4 RS',     'GT',       'Мид-мотор', 500, 3.4, 315, '4.0L Atmospheric Flat-6', 160000, 'images/718-cayman-gt4-rs.jpg'),
  ('Porsche Taycan Turbo S',        'electric', 'Электро',   761, 2.4, 260, 'Электро, 2 мотора',       215000, 'images/taycan-turbo-s.jpg'),
  ('Porsche Taycan 4S',             'electric', 'Электро',   598, 3.7, 250, 'Электро, 2 мотора',       125000, 'images/taycan-4s.jpg'),
  ('Porsche Macan Turbo Electric',  'electric', 'SUV',       639, 3.3, 260, 'Электро, 2 мотора',       115000, 'images/macan-turbo-electric.jpg');

-- Примеры заявок
INSERT INTO test_drives (name, email, model, visit_date, message, created_at) VALUES
  ('Алия Нурланова',     'aliya.nurlanova@mail.kz',  'Porsche Taycan Turbo S',        '2027-01-15', 'Удобно после 15:00, хочу сравнить с Taycan 4S.', '2026-12-10 10:24:00'),
  ('Данияр Сеитов',      'daniyar.seitov@gmail.com', 'Porsche 911 GT3 Touring',       '2027-01-18', 'Интересует механическая коробка передач.',       '2026-12-11 14:05:00'),
  ('Мадина Касымова',    'madina.k@inbox.kz',        'Porsche 911 Carrera S',         '2027-01-20', NULL,                                              '2026-12-12 09:47:00'),
  ('Ерлан Жумабеков',    'erlan.zh@mail.ru',         'Porsche 911 Turbo S Cabriolet', '2027-01-22', 'Можно ли тест-драйв в выходной день?',           '2026-12-13 18:32:00'),
  ('Анна Ким',           'anna.kim@gmail.com',       'Porsche Macan Turbo Electric',  '2027-01-25', 'Нужна консультация по зарядке дома.',            '2026-12-14 11:16:00'),
  ('Тимур Абдрахманов',  'timur.abd@yandex.kz',      'Porsche 911 Turbo',             '2027-02-01', 'Рассматриваю trade-in своего автомобиля.',       '2026-12-15 16:58:00');
