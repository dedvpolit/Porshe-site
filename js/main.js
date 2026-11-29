// main.js — слайдер, галерея с окном просмотра, анимации появления, активный пункт меню.

// ---------- Слайдер на главной ----------
// Кнопки, точки и стрелки клавиатуры переключают слайды; в конце список идёт по кругу.
const slides = document.querySelectorAll(".slide-item");
const dots = document.querySelectorAll(".dot");
const prevButton = document.getElementById("slider-prev");
const nextButton = document.getElementById("slider-next");
const lightbox = document.getElementById("lightbox");

let currentSlide = 0;
let slideTimer;

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function startAutoplay() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function changeSlide(index) {
  goToSlide(index);
  startAutoplay();
}

nextButton.addEventListener("click", () => changeSlide(currentSlide + 1));
prevButton.addEventListener("click", () => changeSlide(currentSlide - 1));

dots.forEach((dot) => {
  dot.addEventListener("click", () => changeSlide(Number(dot.dataset.index)));
});

// Свайп пальцем по слайдеру на телефоне и планшете: влево — следующий слайд, вправо — предыдущий.
const heroSlider = document.getElementById("home");
let touchStartX = 0;
let touchStartY = 0;

heroSlider.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });

heroSlider.addEventListener("touchend", (event) => {
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  const deltaY = event.changedTouches[0].clientY - touchStartY;
  // Горизонтальный жест должен быть заметным и преобладать над вертикальным (иначе это прокрутка страницы).
  if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
    changeSlide(deltaX < 0 ? currentSlide + 1 : currentSlide - 1);
  }
}, { passive: true });

document.addEventListener("keydown", (event) => {
  const tagName = event.target.tagName;
  const isTyping = tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT";

  if (isTyping || lightbox.classList.contains("active")) {
    return;
  }
  if (event.key === "ArrowRight") {
    changeSlide(currentSlide + 1);
  } else if (event.key === "ArrowLeft") {
    changeSlide(currentSlide - 1);
  }
});

startAutoplay();

// ---------- Окно просмотра фото ----------
// Закрывается кнопкой ×, кликом вне фото и клавишей Esc.
const lightboxImage = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(source) {
  lightboxImage.src = source;
  lightbox.classList.add("active");
}

function closeLightbox() {
  lightbox.classList.remove("active");
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => openLightbox(item.dataset.src));
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

// ---------- Плавное появление секций ----------
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
);

document.querySelectorAll(".fade-up").forEach((element) => fadeObserver.observe(element));

// ---------- Подсветка активного пункта меню ----------
const pageSections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY + 140;

  pageSections.forEach((section) => {
    const link = document.querySelector(`.nav-links a[href="#${section.id}"]`);
    if (!link) {
      return;
    }
    const isCurrent =
      scrollPosition >= section.offsetTop &&
      scrollPosition < section.offsetTop + section.offsetHeight;
    link.classList.toggle("active", isCurrent);
  });
});
