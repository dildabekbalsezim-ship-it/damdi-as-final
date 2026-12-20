
// recipes.js — карточкалар, іздеу, сүзгі және модальды терезе

const list = document.getElementById("recipeList");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResult = document.getElementById("noResult");

const sortSelect = document.getElementById("sort");
const favBtn = document.getElementById("favOnly");
const favCount = document.getElementById("favCount");

let recipes = [];
let currentCategory = "all";
let favOnly = false;
let isLoading = false;
let hasError = false;

// Серверден рецепттерді алу
async function loadRecipes() {
    isLoading = true;
    hasError = false;

    list.replaceChildren();
    noResult.style.display = "block";
    noResult.textContent = "Жүктелуде... (Loading...)";

    try {
        const response = await fetch("/api/recipes");

        if (!response.ok) {
            throw new Error("Failed to load recipes");
        }

        recipes = await response.json();

    } catch (error) {
        console.error(error);
        hasError = true;

        noResult.textContent =
            "Рецепттерді жүктеу мүмкін болмады. Қайталап көріңіз.";
    } finally {
        isLoading = false;
    }

    if (!hasError) {
        updateList();
    }
}

// карточкаларды экранға шығару
function showRecipes(arr) {
    list.replaceChildren();

    if (arr.length === 0) {
        noResult.textContent = "Рецепттер табылмады";
        noResult.style.display = "block";
        return;
    }

    noResult.style.display = "none";

    arr.forEach(function (recipe) {
        const card = document.createElement("article");
        card.className = "recipe-card";

        const img = document.createElement("img");
        img.src = recipe.image;
        img.alt = recipe.name;

        const info = document.createElement("div");
        info.className = "recipe-info";

        const cat = document.createElement("span");
        cat.className = "category";
        cat.textContent = recipe.category;

        const title = document.createElement("h3");
        title.textContent = recipe.name;

        const text = document.createElement("p");
        text.textContent = recipe.text;

        const time = document.createElement("p");
        time.className = "time";
        time.textContent =
            "⏱ " + recipe.time + " минут · " + recipe.level;

        const btn = document.createElement("button");
        btn.className = "more-btn";
        btn.textContent = "Толығырақ";

        btn.addEventListener("click", function () {
            openModal(recipe);
        });

        // таңдаулыларға қосу
        const heart = document.createElement("button");
        heart.className = "heart-btn";
        heart.textContent = isFavourite(recipe.id) ? "❤️" : "🤍";

        heart.addEventListener("click", function () {
            toggleFavourite(recipe.id);
            updateList();
        });

        info.append(cat, title, text, time, btn, heart);
        card.append(img, info);
        list.appendChild(card);
    });
}

// іздеу + сүзгі
function updateList() {
    if (isLoading || hasError) return;

    const word = searchInput.value.trim().toLowerCase();

    const result = recipes.filter(function (r) {
        const okName = r.name.toLowerCase().includes(word);

        const okCat =
            currentCategory === "all" ||
            r.category === currentCategory;

        const okFav = !favOnly || isFavourite(r.id);

        return okName && okCat && okFav;
    });

    // сұрыптау
    const sortValue = sortSelect.value;

    if (sortValue === "name") {
        result.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });
    } else if (sortValue === "time") {
        result.sort(function (a, b) {
            return a.time - b.time;
        });
    }

    favCount.textContent = favourites.length;

    showRecipes(result);
}

searchInput.addEventListener("input", updateList);
sortSelect.addEventListener("change", updateList);

favBtn.addEventListener("click", function () {
    favOnly = !favOnly;
    favBtn.classList.toggle("active");
    updateList();
});

filterButtons.forEach(function (button) {
    if (button.id === "favOnly") return;

    button.addEventListener("click", function () {
        filterButtons.forEach(function (b) {
            if (b.id !== "favOnly") {
                b.classList.remove("active");
            }
        });

        button.classList.add("active");
        currentCategory = button.dataset.cat;
        updateList();
    });
});

// ===== Модальды терезе =====

const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

function openModal(recipe) {
    modalContent.replaceChildren();

    const img = document.createElement("img");
    img.src = recipe.image;
    img.alt = recipe.name;

    const title = document.createElement("h2");
    title.textContent = recipe.name;

    const description = document.createElement("p");
    description.textContent = recipe.text;

    const category = document.createElement("p");
    category.textContent = "Санаты: " + recipe.category;

    const time = document.createElement("p");
    time.textContent = "Уақыты: " + recipe.time + " минут";

    const level = document.createElement("p");
    level.textContent = "Күрделілігі: " + recipe.level;

    modalContent.append(
        img,
        title,
        description,
        category,
        time,
        level
    );

    // Тек сайттың ішкі рецепт сілтемелерін қолдану
    if (
        typeof recipe.link === "string" &&
        /^details\.html#[a-zA-Z0-9_-]+$/.test(recipe.link)
    ) {
        const link = document.createElement("a");
        link.className = "main-button";
        link.href = recipe.link;
        link.textContent = "Дайындау жолын көру →";

        modalContent.appendChild(link);
    } else {
        const message = document.createElement("p");
        message.className = "time";
        message.textContent = "Толық рецепт жақында қосылады 🙂";

        modalContent.appendChild(message);
    }

    modal.classList.add("open");
}

function closeModal() {
    modal.classList.remove("open");
}

modalClose.addEventListener("click", closeModal);

// терезенің сыртын басқанда жабылады
modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
});

// Esc пернесі
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
});

// Бет ашылғанда серверден рецепттерді жүктеу
loadRecipes();
