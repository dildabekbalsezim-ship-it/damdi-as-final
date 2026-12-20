
const recipeList = document.getElementById("adminRecipes");
const submissionList = document.getElementById("adminSubmissions");
const form = document.getElementById("addRecipeForm");
const message = document.getElementById("message");

// Хабарлама көрсету
function showMessage(text, success) {
    message.textContent = text;
    message.className = success
        ? "success-message"
        : "error-message";
}

// Барлық рецепттерді жүктеу
async function loadRecipes() {
    recipeList.textContent = "Жүктелуде...";

    try {
        const response = await fetch("/api/recipes");

        if (!response.ok) {
            throw new Error("Рецепттерді жүктеу қатесі.");
        }

        const recipes = await response.json();

        document.getElementById("recipeCount").textContent =
            recipes.length;

        recipeList.replaceChildren();

        if (recipes.length === 0) {
            recipeList.textContent = "Рецепттер жоқ.";
            return;
        }

        recipes.forEach(function (recipe) {
            const row = document.createElement("div");
            row.className = "recipe-row";

            const name = document.createElement("span");
            name.textContent =
                recipe.name + " — " + recipe.category;

            const button = document.createElement("button");
            button.className = "delete-btn";
            button.textContent = "Өшіру";

            button.addEventListener("click", function () {
                deleteRecipe(recipe.id);
            });

            row.append(name, button);
            recipeList.appendChild(row);
        });

    } catch (error) {
        console.error(error);
        recipeList.textContent = "Рецепттерді жүктеу мүмкін болмады.";
        document.getElementById("recipeCount").textContent = "—";
    }
}

// Қолданушылардың ұсыныстарын жүктеу
async function loadSubmissions() {
    submissionList.textContent = "Жүктелуде...";

    try {
        const response = await fetch("/api/submissions");

        if (!response.ok) {
            throw new Error("Ұсыныстарды жүктеу қатесі.");
        }

        const submissions = await response.json();

        document.getElementById("submissionCount").textContent =
            submissions.length;

        submissionList.replaceChildren();

        if (submissions.length === 0) {
            submissionList.textContent = "Ұсыныстар әлі жоқ.";
            return;
        }

        submissions.forEach(function (item) {
            const card = document.createElement("article");
            card.className = "submission-card";

            const title = document.createElement("h3");
            title.textContent = item.name;
            card.appendChild(title);

            const fields = [
                "Санаты: " + item.category,
                "Уақыты: " + item.time + " минут",
                "Өнімдер: " + item.ingredients,
                "Дайындау жолы: " + item.instructions,
                "Автор: " + item.author,
                "Email: " + item.email
            ];

            fields.forEach(function (field) {
                const p = document.createElement("p");
                p.textContent = field;
                card.appendChild(p);
            });

            submissionList.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        submissionList.textContent =
            "Ұсыныстарды жүктеу мүмкін болмады.";

        document.getElementById("submissionCount").textContent = "—";
    }
}

// Жаңа рецепт қосу
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const button = form.querySelector("button");

    if (button.disabled) return;

    const recipe = {
        name: document.getElementById("name").value.trim(),
        category: document.getElementById("category").value,
        time: Number(document.getElementById("time").value),
        level: document.getElementById("level").value,
        image: document.getElementById("image").value.trim(),
        text: document.getElementById("text").value.trim(),
        link: ""
    };

    button.disabled = true;

    try {
        const response = await fetch("/api/recipes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(recipe)
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || "Қате пайда болды.", false);
            return;
        }

        showMessage("Рецепт сәтті қосылды!", true);

        form.reset();
        await loadRecipes();

    } catch (error) {
        console.error(error);
        showMessage("Сервермен байланысу мүмкін болмады.", false);

    } finally {
        button.disabled = false;
    }
});

// Рецептті өшіру
async function deleteRecipe(id) {
    const confirmed = confirm("Рецептті өшіргіңіз келе ме?");

    if (!confirmed) return;

    try {
        const response = await fetch("/api/recipes/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            const result = await response.json();
            showMessage(result.error || "Өшіру қатесі.", false);
            return;
        }

        showMessage("Рецепт сәтті өшірілді!", true);

        await loadRecipes();

    } catch (error) {
        console.error(error);
        showMessage("Сервермен байланысу мүмкін болмады.", false);
    }
}

// Бет ашылғанда деректерді жүктеу
loadRecipes();
loadSubmissions();
