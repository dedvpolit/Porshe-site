// form.js — R4: проверка формы заявки при отправке.
// Страница не перезагружается, ошибки показываются рядом с полями,
// при успехе появляется сообщение и форма очищается.

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("form-success");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const dateInput = document.getElementById("visitDate");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Сегодняшняя дата в формате ГГГГ-ММ-ДД (по местному времени).
function getTodayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Каждая функция возвращает текст ошибки или пустую строку, если всё верно.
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

// Показывает или убирает сообщение об ошибке рядом с полем.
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

dateInput.min = getTodayString();

// Пока человек исправляет поле, ошибка обновляется сразу.
fieldChecks.forEach(({ input, validate }) => {
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) {
      showFieldError(input, validate());
    }
    formSuccess.classList.remove("show");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.classList.remove("show");

  if (!validateForm()) {
    return;
  }

  contactForm.reset();
  clearErrors();
  formSuccess.textContent = "Спасибо! Заявка отправлена. Менеджер свяжется с вами.";
  formSuccess.classList.add("show");
});
