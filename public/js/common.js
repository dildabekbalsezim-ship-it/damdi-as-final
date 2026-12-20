// common.js — барлық беттерде жұмыс істейді
// 1) Бургер мәзір  2) Қараңғы / жарық тақырып  3) Жоғары түймесі

// ===== 1. Бургер мәзір =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", function () {
    menu.classList.toggle("open");
    burger.classList.toggle("open");
});

// мәзірдегі сілтемені басқанда мәзір жабылады
const menuLinks = menu.querySelectorAll("a");
for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
        menu.classList.remove("open");
        burger.classList.remove("open");
    });
}

// ===== 2. Тақырып (theme) =====
const themeBtn = document.getElementById("themeBtn");

// бет ашылғанда сақталған тақырыпты тексереміз
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙";
    }
});

// ===== 3. Жоғары қарай түймесі =====
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        toTop.classList.add("show");
    } else {
        toTop.classList.remove("show");
    }
});

toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
