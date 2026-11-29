// data.js — данные для карточек моделей (R3).
// image — локальное фото в папке images/, fallback — запасная ссылка, если файла нет.
// Позже этот массив можно заменить загрузкой из базы данных.
const models = [
  {
    id: 1,
    name: "Porsche 911 S/T",
    category: "911",
    badge: "Эксклюзив",
    power: 525,
    accel: 3.7,
    speed: 300,
    engine: "4.0L Atmospheric Flat-6",
    price: 434510,
    image: "images/911-st.jpg",
    photo: true
  },
  {
    id: 2,
    name: "Porsche 911 Turbo",
    category: "911",
    badge: "Флагман",
    power: 580,
    accel: 2.8,
    speed: 320,
    engine: "3.8L Twin-Turbo Flat-6",
    price: 294112,
    image: "images/911-turbo.jpg",
    photo: true
  },
  {
    id: 3,
    name: "Porsche 911 Carrera S",
    category: "911",
    badge: "Классика",
    power: 450,
    accel: 3.7,
    speed: 308,
    engine: "3.0L Twin-Turbo Flat-6",
    price: 189060,
    image: "images/911-carrera-s.jpg",
    photo: true
  },
  {
    id: 4,
    name: "Porsche 911 Turbo S",
    category: "911",
    badge: "Топ",
    power: 650,
    accel: 2.7,
    speed: 330,
    engine: "3.8L Twin-Turbo Flat-6",
    price: 258000,
    image: "images/911-turbo-s.jpg",
    photo: true
  },
  {
    id: 5,
    name: "Porsche 911 Turbo S Cabriolet",
    category: "911",
    badge: "Кабриолет",
    power: 650,
    accel: 2.8,
    speed: 330,
    engine: "3.8L Twin-Turbo Flat-6",
    price: 273000,
    image: "images/911-turbo-s-cabriolet.jpg",
    fallback: "https://files.porsche.com/filestore/image/multimedia/none/911-tus-cab-modelimage-sideshot/model/9e30bd39-95bf-11ea-80c9-005056bbdc38/porsche-model.png",
    photo: true
  },
  {
    id: 6,
    name: "Porsche 911 GT3 Touring",
    category: "GT",
    badge: "GT",
    power: 510,
    accel: 3.4,
    speed: 318,
    engine: "4.0L Atmospheric Flat-6",
    price: 205000,
    image: "images/911-gt3-touring.jpg",
    fallback: "https://porsche.ua/storage/local/assetPreview/image/porsche-911-gt3-touring.webp",
    photo: true
  },
  {
    id: 7,
    name: "Porsche 911 GT3 RS",
    category: "GT",
    badge: "Трек",
    power: 525,
    accel: 3.2,
    speed: 296,
    engine: "4.0L Atmospheric Flat-6",
    price: 241000,
    image: "images/911-gt3-rs.jpg",
    fallback: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    photo: true
  },
  {
    id: 8,
    name: "Porsche Taycan Turbo S",
    category: "electric",
    badge: "Электро",
    power: 761,
    accel: 2.4,
    speed: 260,
    engine: "Электро, 2 мотора",
    price: 215000,
    image: "images/taycan-turbo-s.jpg",
    fallback: "https://images.unsplash.com/photo-1611821064430-0d410849a6c0?auto=format&fit=crop&w=900&q=80",
    photo: true
  }
];
