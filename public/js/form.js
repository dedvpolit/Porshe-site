// Форма записи на тест-драйв: проверка полей и отправка на /api/test-drives.

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("form-submit");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const dateInput = document.getElementById("visitDate");
const messageInput = document.getElementById("message");
const modelInput = document.getElementById("modelSelect");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Сегодняшняя дата в виде ГГГГ-ММ-ДД.
function getTodayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Каждая проверка возвращает текст ошибки или "".
function validateName() {
  const value = nameInput.value.trim();
  if (value === "") {
    return "Введите ваше имя.";
  }
  if (value.length < 2) {
    return "Имя должно содержать минимум 2 символа.";
  }
  return "";
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === "") {
    return "Введите email.";
  }
  if (!EMAIL_PATTERN.test(value)) {
    return "Введите email вида name@mail.kz.";
  }
  return "";
}

function validateDate() {
  if (dateInput.value === "") {
    return "Выберите дату визита.";
  }
  if (dateInput.value < getTodayString()) {
    return "Выберите дату начиная с сегодняшнего дня.";
  }
  return "";
}

const fieldChecks = [
  { input: nameInput, validate: validateName },
  { input: emailInput, validate: validateEmail },
  { input: dateInput, validate: validateDate }
];

// Ошибка под полем.
function showFieldError(input, message) {
  const errorBox = document.getElementById(`${input.id}-error`);
  errorBox.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", String(message !== ""));
}

function validateForm() {
  let firstInvalid = null;

  fieldChecks.forEach(({ input, validate }) => {
    const message = validate();
    showFieldError(input, message);
    if (message !== "" && firstInvalid === null) {
      firstInvalid = input;
    }
  });

  if (firstInvalid !== null) {
    firstInvalid.focus();
    return false;
  }
  return true;
}

function clearErrors() {
  fieldChecks.forEach(({ input }) => showFieldError(input, ""));
}

// Сообщение над формой. type: "success", "error" или "" (скрыть).
function showFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.classList.toggle("success", type === "success");
  formMessage.classList.toggle("error", type === "error");
}

dateInput.min = getTodayString();

// Пока пользователь исправляет поле, ошибка обновляется.
fieldChecks.forEach(({ input, validate }) => {
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) {
      showFieldError(input, validate());
    }
    showFormMessage("", "");
  });
});

// Отправка заявки. Возвращает текст ошибки или "", если всё сохранилось.
async function sendTestDrive(data) {
  try {
    const response = await fetch("/api/test-drives", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const answer = await response.json().catch(() => ({}));
      return answer.error || `Ошибка сервера (код ${response.status}).`;
    }
    return "";
  } catch (error) {
    console.error("Сервер недоступен:", error);
    return "Сервер не отвечает. Проверьте подключение и попробуйте позже.";
  }
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  showFormMessage("", "");

  if (!validateForm()) {
    return;
  }

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    model: modelInput.value,
    visit_date: dateInput.value,
    message: messageInput.value.trim()
  };

  submitButton.disabled = true;
  submitButton.textContent = "Отправка…";

  const errorMessage = await sendTestDrive(data);

  submitButton.disabled = false;
  submitButton.textContent = "Отправить заявку";

  if (errorMessage !== "") {
    showFormMessage(errorMessage, "error");
    return;
  }

  contactForm.reset();
  modelInput.selectedIndex = 0;
  clearErrors();
  showFormMessage("Спасибо! Заявка сохранена. Менеджер свяжется с вами.", "success");
});
