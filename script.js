
"use strict";

/* =========================================================
   1. Экран загрузки (2 секунды)
   ========================================================= */
const preloader = document.getElementById("preloader");

window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("hidden");
    // После скрытия прелоадера запускаем появление элементов
    startReveal();
  }, 2000);
});

/* =========================================================
   2. Плавное появление элементов (Intersection Observer)
   ========================================================= */
function startReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    // Фолбэк для старых браузеров
    revealElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el, index) => {
    // Небольшая задержка для каскадного эффекта
    el.style.transitionDelay = `${index * 0.08}s`;
    observer.observe(el);
  });
}

/* =========================================================
   3. Кнопка "Посмотреть видео"
   ========================================================= */
const videoBtn = document.getElementById("videoBtn");
const videoWrap = document.getElementById("videoWrap");
const video = document.getElementById("video");

videoBtn.addEventListener("click", () => {
  // Показываем блок с видео
  videoWrap.classList.add("show");
  videoBtn.classList.add("hidden");

  // Небольшая задержка перед воспроизведением, чтобы анимация успела начаться
  setTimeout(() => {
    // Если у видео есть источник — пробуем воспроизвести
    if (video.querySelector("source")?.src) {
      video.play().catch(() => {
        // Автовоспроизведение может быть заблокировано — ничего страшного
      });
    }
    // Плавно прокручиваем к видео
    videoWrap.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 350);
});

/* =========================================================
   4. Фоновые летающие сердечки
   ========================================================= */
const heartsBg = document.getElementById("heartsBg");
const HEART_SYMBOLS = ["❤️", "💕", "💖", "💗", "💓", "🩷"];
const MAX_HEARTS = 18;

let heartCount = 0;

function createHeart() {
  if (heartCount >= MAX_HEARTS) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent =
    HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];

  // Случайные параметры
  const size = 14 + Math.random() * 22; // 14–36px
  const left = Math.random() * 100; // %
  const duration = 9 + Math.random() * 8; // 9–17s
  const delay = Math.random() * 4; // 0–4s
  const opacity = 0.35 + Math.random() * 0.5;

  heart.style.left = `${left}%`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${duration}s`;
  heart.style.animationDelay = `${delay}s`;
  heart.style.opacity = opacity;

  heartsBg.appendChild(heart);
  heartCount++;

  // Удаляем сердечко после завершения анимации
  heart.addEventListener("animationend", () => {
    heart.remove();
    heartCount--;
  });
}

// Создаём сердечки постепенно
function spawnHearts() {
  createHeart();
  // Случайный интервал между появлениями
  const nextDelay = 600 + Math.random() * 900;
  setTimeout(spawnHearts, nextDelay);
}

// Запускаем после загрузки страницы
window.addEventListener("load", () => {
  // Первые сердечки создаём сразу
  for (let i = 0; i < 5; i++) {
    setTimeout(createHeart, i * 300);
  }
  // Затем — бесконечный цикл
  setTimeout(spawnHearts, 1800);
});
