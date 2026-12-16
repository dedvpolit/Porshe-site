// Страница администратора: заявки, добавление и удаление моделей.
// Текст от посетителей выводим через textContent, чтобы HTML из него не выполнялся.

const requestsBody = document.getElementById("requests-body");
const requestsTable = document.getElementById("requests-table");
const requestsStatus = document.getElementById("requests-status");
const reloadRequestsButton = document.getElementById("reload-requests");

const addForm = document.getElementById("add-model-form");
const addMessage = document.getElementById("add-message");
const addSubmit = document.getElementById("add-submit");

const adminModels = document.getElementById("admin-models");
const modelsAdminStatus = document.getElementById("models-admin-status");

const CATEGORY_NAMES = { "911": "911", GT: "GT", electric: "Электро" };

// Текст под заголовком блока. isError делает его красным.
function setStatus(element, text, isError) {
  element.textContent = text;
  element.hidden = text === "";
  element.classList.toggle("error", isError === true);
}

// Берёт текст ошибки из ответа сервера.
async function getErrorText(response) {
  const answer = await response.json().catch(() => ({}));
  return answer.error || `Ошибка сервера (код ${response.status})`;
}

function createCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  return cell;
}

function formatDateTime(isoText) {
  return new Date(isoText).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// Заявки

async function loadRequests() {
  setStatus(requestsStatus, "Загрузка…", false);

  try {
    const response = await fetch("/api/test-drives");
    if (!response.ok) {
      throw new Error(await getErrorText(response));
    }
    const requests = await response.json();

    const rows = requests.map((request) => {
      const row = document.createElement("tr");
      row.append(
        createCell(String(request.id)),
        createCell(request.name),
        createCell(request.email),
        createCell(request.model),
        createCell(request.visit_date),
        createCell(request.message || "—"),
        createCell(formatDateTime(request.created_at))
      );
      return row;
    });

    requestsBody.replaceChildren(...rows);
    requestsTable.hidden = requests.length === 0;
    setStatus(requestsStatus, requests.length === 0 ? "Заявок пока нет." : "", false);
  } catch (error) {
    console.error("Не удалось загрузить заявки:", error);
    requestsTable.hidden = true;
    setStatus(requestsStatus, "Не удалось загрузить заявки. Сервер не отвечает.", true);
  }
}

reloadRequestsButton.addEventListener("click", loadRequests);

// Список моделей и удаление

function createModelRow(model) {
  const item = document.createElement("li");
  item.className = "admin-model";

  const info = document.createElement("div");
  info.className = "admin-model-info";

  const name = document.createElement("strong");
  name.textContent = model.name;

  const details = document.createElement("span");
  details.className = "admin-model-details";
  details.textContent =
    `${CATEGORY_NAMES[model.category] || model.category} · ${model.power} л.с. · ` +
    `${model.acceleration} сек · ${model.top_speed} км/ч · €${model.price.toLocaleString("en-US")}`;

  info.append(name, details);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn-outline admin-delete";
  deleteButton.dataset.id = String(model.id);
  deleteButton.dataset.name = model.name;
  deleteButton.textContent = "Удалить";

  item.append(info, deleteButton);
  return item;
}

async function loadModelsList() {
  setStatus(modelsAdminStatus, "Загрузка…", false);

  try {
    const response = await fetch("/api/models");
    if (!response.ok) {
      throw new Error(await getErrorText(response));
    }
    const models = await response.json();
    adminModels.replaceChildren(...models.map(createModelRow));
    setStatus(modelsAdminStatus, models.length === 0 ? "Моделей пока нет." : "", false);
  } catch (error) {
    console.error("Не удалось загрузить модели:", error);
    adminModels.replaceChildren();
    setStatus(modelsAdminStatus, "Не удалось загрузить модели. Сервер не отвечает.", true);
  }
}

adminModels.addEventListener("click", async (event) => {
  const button = event.target.closest(".admin-delete");
  if (!button) {
    return;
  }
  if (!window.confirm(`Удалить «${button.dataset.name}»?`)) {
    return;
  }

  button.disabled = true;
  try {
    const response = await fetch(`/api/models/${button.dataset.id}`, { method: "DELETE" });
    if (response.status !== 204) {
      throw new Error(await getErrorText(response));
    }
    showToast(`Удалено: ${button.dataset.name}`);
    await loadModelsList();
  } catch (error) {
    console.error("Не удалось удалить модель:", error);
    button.disabled = false;
    setStatus(modelsAdminStatus, `Не удалось удалить: ${error.message}`, true);
  }
});

// Добавление модели

function showAddMessage(text, type) {
  addMessage.textContent = text;
  addMessage.classList.toggle("success", type === "success");
  addMessage.classList.toggle("error", type === "error");
}

// Проверка полей перед отправкой. Возвращает текст ошибки или "".
function validateModel(data) {
  if (data.name === "") {
    return "Введите название модели.";
  }
  if (data.badge === "") {
    return "Введите метку для карточки (например «Новинка»).";
  }
  if (!Number.isInteger(data.power) || data.power <= 0) {
    return "Мощность — целое число больше 0.";
  }
  if (!(data.acceleration > 0 && data.acceleration < 100)) {
    return "Разгон — число от 0 до 100 секунд.";
  }
  if (!Number.isInteger(data.top_speed) || data.top_speed <= 0) {
    return "Макс. скорость — целое число больше 0.";
  }
  if (data.engine === "") {
    return "Укажите двигатель.";
  }
  if (!Number.isInteger(data.price) || data.price <= 0) {
    return "Цена — целое число больше 0.";
  }
  return "";
}

addForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(addForm);
  const data = {
    name: String(formData.get("name")).trim(),
    category: String(formData.get("category")),
    badge: String(formData.get("badge")).trim(),
    power: Number(formData.get("power")),
    acceleration: Number(formData.get("acceleration")),
    top_speed: Number(formData.get("top_speed")),
    engine: String(formData.get("engine")).trim(),
    price: Number(formData.get("price")),
    image: String(formData.get("image")).trim()
  };

  const browserError = validateModel(data);
  if (browserError !== "") {
    showAddMessage(browserError, "error");
    return;
  }

  addSubmit.disabled = true;
  try {
    const response = await fetch("/api/models", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      showAddMessage(await getErrorText(response), "error");
      return;
    }
    const created = await response.json();
    addForm.reset();
    showAddMessage(`Модель «${created.name}» добавлена. Она уже есть на сайте.`, "success");
    await loadModelsList();
  } catch (error) {
    console.error("Сервер недоступен:", error);
    showAddMessage("Сервер не отвечает. Попробуйте позже.", "error");
  } finally {
    addSubmit.disabled = false;
  }
});

loadRequests();
loadModelsList();
