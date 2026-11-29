// models.js — R3: карточки моделей создаются из массива models (data.js),
// с поиском по названию, фильтром по категориям и сообщением «ничего не найдено».

const modelsGrid = document.getElementById("models-grid");
const noResults = document.getElementById("no-results");
const searchInput = document.getElementById("model-search");
const filterButtons = document.getElementById("filter-buttons");
const modelSelect = document.getElementById("modelSelect");

let activeCategory = "all";
let searchQuery = "";

// Создаёт элемент с классом и текстом (текст — только через textContent).
function createElementWithText(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function createSpecItem(label, value) {
  const item = createElementWithText("li", "spec-item");
  item.append(
    createElementWithText("span", "spec-label", label),
    createElementWithText("span", "spec-val", value)
  );
  return item;
}

function createModelCard(model) {
  const card = createElementWithText("div", "model-card");

  const badge = createElementWithText("span", "model-badge", model.badge);

  const imageWrapper = createElementWithText("div", "model-img-wrapper");
  if (model.photo) {
    imageWrapper.classList.add("photo");
  }
  const image = document.createElement("img");
  image.src = model.image;
  image.alt = model.name;
  image.loading = "lazy";
  // Если локальное фото не найдено — пробуем запасную ссылку, затем показываем значок.
  image.addEventListener("error", () => {
    if (model.fallback && image.getAttribute("src") !== model.fallback) {
      image.src = model.fallback;
    } else {
      imageWrapper.classList.add("no-image");
    }
  });
  imageWrapper.append(image);

  const info = createElementWithText("div", "model-info");
  const specs = createElementWithText("ul", "specs-list");
  specs.append(
    createSpecItem("Мощность", `${model.power} л.с.`),
    createSpecItem("Разгон 0-100 км/ч", `${model.accel} сек`),
    createSpecItem("Макс. скорость", `${model.speed} км/ч`),
    createSpecItem("Двигатель", model.engine)
  );

  const price = createElementWithText(
    "div",
    "model-price",
    `от €${model.price.toLocaleString("en-US")}`
  );

  const bookButton = createElementWithText("button", "btn btn-primary btn-book", "Заказать");
  bookButton.type = "button";
  bookButton.dataset.model = model.name;

  info.append(createElementWithText("h3", "model-name", model.name), specs, price, bookButton);
  card.append(badge, imageWrapper, info);
  return card;
}

// Перерисовывает сетку карточек для переданного списка.
function renderCards(list) {
  modelsGrid.replaceChildren(...list.map(createModelCard));
  noResults.classList.toggle("show", list.length === 0);
}

// Выбирает модели по активной категории и тексту поиска.
function getFilteredModels() {
  const query = searchQuery.trim().toLowerCase();

  return models.filter((model) => {
    const matchesCategory = activeCategory === "all" || model.category === activeCategory;
    const matchesQuery = model.name.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
}

function updateCards() {
  renderCards(getFilteredModels());
}

// Список моделей в форме заявки берётся из того же массива.
function fillModelSelect() {
  const options = models.map((model) => {
    const option = document.createElement("option");
    option.value = model.name;
    option.textContent = model.name;
    return option;
  });
  modelSelect.replaceChildren(...options);
}

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  updateCards();
});

filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) {
    return;
  }

  activeCategory = button.dataset.category;
  filterButtons.querySelectorAll(".filter-btn").forEach((item) => {
    item.classList.toggle("active", item === button);
  });
  updateCards();
});

// Кнопка «Заказать» подставляет модель в форму и прокручивает страницу к ней.
modelsGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".btn-book");
  if (!button) {
    return;
  }

  modelSelect.value = button.dataset.model;
  document.getElementById("section-contact").scrollIntoView({ behavior: "smooth" });
  showToast(`Выбрана модель: ${button.dataset.model}`);
});

fillModelSelect();
updateCards();
