// Карточки моделей: загрузка с сервера, поиск и фильтр.

const modelsGrid = document.getElementById("models-grid");
const noResults = document.getElementById("no-results");
const searchInput = document.getElementById("model-search");
const filterButtons = document.getElementById("filter-buttons");
const modelSelect = document.getElementById("modelSelect");
const modelsStatus = document.getElementById("models-status");

let models = []; // модели с сервера
let activeCategory = "all";
let searchQuery = "";

// Создаёт элемент с классом и текстом.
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
  imageWrapper.classList.add("photo");
  const image = document.createElement("img");
  image.alt = model.name;
  image.loading = "lazy";
  // Нет фото или оно не загрузилось: показываем значок.
  image.addEventListener("error", () => imageWrapper.classList.add("no-image"));
  if (model.image) {
    image.src = model.image;
  } else {
    imageWrapper.classList.add("no-image");
  }
  imageWrapper.append(image);

  const info = createElementWithText("div", "model-info");
  const specs = createElementWithText("ul", "specs-list");
  specs.append(
    createSpecItem("Мощность", `${model.power} л.с.`),
    createSpecItem("Разгон 0-100 км/ч", `${model.acceleration} сек`),
    createSpecItem("Макс. скорость", `${model.top_speed} км/ч`),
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

// Рисует карточки из списка.
function renderCards(list) {
  modelsGrid.replaceChildren(...list.map(createModelCard));
  noResults.classList.toggle("show", list.length === 0);
}

// Модели с учётом категории и поиска.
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

// Список моделей в форме заявки.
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

// Сообщение над карточками: «Загрузка…» или ошибка.
function showModelsStatus(message, isError) {
  modelsStatus.textContent = message;
  modelsStatus.classList.toggle("show", message !== "");
  modelsStatus.classList.toggle("error", isError === true);
}

// Загрузка моделей с сервера.
async function loadModels() {
  showModelsStatus("Загрузка…", false);
  noResults.classList.remove("show");

  try {
    const response = await fetch("/api/models");
    if (!response.ok) {
      throw new Error(`Сервер ответил кодом ${response.status}`);
    }
    models = await response.json();
    showModelsStatus("", false);
    fillModelSelect();
    updateCards();
  } catch (error) {
    console.error("Не удалось загрузить модели:", error);
    modelsGrid.replaceChildren();
    showModelsStatus("Не удалось загрузить модели. Сервер не отвечает — попробуйте обновить страницу позже.", true);
  }
}

// «Заказать»: выбирает модель в форме и прокручивает к ней.
modelsGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".btn-book");
  if (!button) {
    return;
  }

  modelSelect.value = button.dataset.model;
  document.getElementById("section-contact").scrollIntoView({ behavior: "smooth" });
  showToast(`Выбрана модель: ${button.dataset.model}`);
});

loadModels();
