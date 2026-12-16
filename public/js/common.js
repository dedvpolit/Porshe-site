// Общий код для обеих страниц: меню, тема, шапка, уведомление.

// Бургер-меню на телефоне. Клик по ссылке закрывает меню.
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.getElementById("nav-links");

function setMenuOpen(isOpen) {
  navLinks.classList.toggle("active", isOpen);
  mobileToggle.setAttribute("aria-expanded", String(isOpen));

  const icon = mobileToggle.querySelector("i");
  icon.classList.toggle("fa-xmark", isOpen);
  icon.classList.toggle("fa-bars", !isOpen);
}

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("active"));
  });

  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
}

// Тема: класс "light" на <body>, выбор хранится в localStorage.
const THEME_KEY = "porsche-theme";
const themeToggle = document.getElementById("theme-toggle");

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch (error) {
    return "dark";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // если localStorage недоступен, тема просто не сохранится
  }
}

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);

  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    icon.classList.toggle("fa-sun", !isLight);
    icon.classList.toggle("fa-moon", isLight);
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Включить тёмную тему" : "Включить светлую тему"
    );
  }
}

applyTheme(getSavedTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
}

// Фон у шапки после прокрутки
const siteHeader = document.getElementById("header");

if (siteHeader) {
  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 50);
  });
}

// Всплывающее уведомление внизу экрана
const toastBox = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");
let toastTimer;

function showToast(message) {
  toastMessage.textContent = message;
  toastBox.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastBox.classList.remove("show"), 4000);
}
