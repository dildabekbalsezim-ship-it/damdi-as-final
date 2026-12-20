// faq.js — аккордеон: сұрақты басқанда жауабы ашылады

const questions = document.querySelectorAll(".faq-question");

questions.forEach(function (q) {
    q.addEventListener("click", function () {
        const item = q.parentElement;
        item.classList.toggle("open");
        q.querySelector("span").textContent = item.classList.contains("open") ? "−" : "+";
    });
});
