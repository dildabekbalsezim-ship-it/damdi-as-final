// share.js — форманы тексеру және серверге жіберу

const form = document.getElementById("recipeForm");
const success = document.getElementById("success");
const serverError = document.getElementById("server-error");
const submitButton = form.querySelector('button[type="submit"]');

const instructionsField = document.getElementById("instructions");
const counter = document.getElementById("counter");

// Қате хабарды көрсету
function showError(id, message) {
    document.getElementById(id + "-error").textContent = message;
    document.getElementById(id).classList.add("invalid");
}

// Қатені өшіру
function clearError(id) {
    document.getElementById(id + "-error").textContent = "";
    document.getElementById(id).classList.remove("invalid");
}

// Форманы жіберу
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (submitButton.disabled) return;

    success.style.display = "none";
    serverError.style.display = "none";

    let ok = true;

    const name = document.getElementById("recipe-name").value.trim();
    const category = document.getElementById("category").value;
    const time = document.getElementById("time").value.trim();
    const ingredients = document.getElementById("ingredients").value.trim();
    const instructions = instructionsField.value.trim();
    const author = document.getElementById("author").value.trim();
    const email = document.getElementById("email").value.trim();

    [
        "recipe-name",
        "category",
        "time",
        "ingredients",
        "instructions",
        "author",
        "email"
    ].forEach(clearError);

    // Браузерлік валидация
    if (name === "" || name.length > 100) {
        showError("recipe-name", "Тағамның атауын жаз (1-100 таңба).");
        ok = false;
    }

    if (!["breakfast", "lunch", "dinner", "dessert"].includes(category)) {
        showError("category", "Санатты таңда.");
        ok = false;
    }

    if (time === "") {
        showError("time", "Дайындау уақытын жаз.");
        ok = false;
    } else if (
        !Number.isInteger(Number(time)) ||
        Number(time) < 1 ||
        Number(time) > 300
    ) {
        showError("time", "Уақыт 1-300 аралығындағы бүтін сан болуы керек.");
        ok = false;
    }

    if (ingredients === "") {
        showError("ingredients", "Қажетті өнімдерді жаз.");
        ok = false;
    }

    if (instructions.length < 20 || instructions.length > 500) {
        showError(
            "instructions",
            "Дайындау жолын 20-500 таңба аралығында жаз."
        );
        ok = false;
    }

    if (author === "" || author.length > 100) {
        showError("author", "Атыңды жаз (1-100 таңба).");
        ok = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

    if (email === "") {
        showError("email", "Электрондық поштаңды жаз.");
        ok = false;
    } else if (!emailPattern.test(email) || email.length > 150) {
        showError("email", "Поштаны name@mail.kz сияқты жаз.");
        ok = false;
    }

    // Қате болса, серверге жібермейміз
    if (!ok) return;

    // Серверге жіберілетін объект
    const recipeData = {
        name: name,
        category: category,
        time: Number(time),
        ingredients: ingredients,
        instructions: instructions,
        author: author,
        email: email
    };

    submitButton.disabled = true;
    submitButton.textContent = "Жіберілуде...";

    try {
        const response = await fetch("/api/submissions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(recipeData)
        });

        const result = await response.json();

        if (!response.ok) {
            serverError.textContent = result.error || "Қате пайда болды.";
            serverError.style.display = "block";
            return;
        }

        // Сәтті жіберілгенде
        success.textContent = "✅ Рахмет! Рецептің қабылданды!";
        success.style.display = "block";

        form.reset();

        counter.textContent = "0 / 500";
        counter.classList.remove("warn");

    } catch (error) {
        console.error(error);

        serverError.textContent =
            "Сервермен байланысу мүмкін болмады. Қайталап көріңіз.";

        serverError.style.display = "block";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Рецептті ұсыну";
    }
});

// ===== Таңба санағыш =====

instructionsField.addEventListener("input", function () {
    const len = instructionsField.value.length;

    counter.textContent = len + " / 500";

    if (len > 450) {
        counter.classList.add("warn");
    } else {
        counter.classList.remove("warn");
    }
});
