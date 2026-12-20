
const express = require("express");
const path = require("path");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// GET all recipes
app.get("/api/recipes", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM recipes ORDER BY id"
        );

        res.status(200).json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Database error"
        });
    }
});

// POST — қолданушының рецептісін сақтау
app.post("/api/submissions", async (req, res) => {
    const {
        name,
        category,
        time,
        ingredients,
        instructions,
        author,
        email
    } = req.body || {};

    // Серверлік валидация
    if (typeof name !== "string" ||
        !name.trim() || name.trim().length > 100) {
        return res.status(400).json({
            error: "Тағамның атауын дұрыс жаз."
        });
    }

    const categories = [
        "breakfast", "lunch", "dinner", "dessert"
    ];

    if (!categories.includes(category)) {
        return res.status(400).json({
            error: "Санатты дұрыс таңда."
        });
    }

    if (!Number.isInteger(time) || time < 1 || time > 300) {
        return res.status(400).json({
            error: "Уақыт 1-ден 300 минутқа дейін болуы керек."
        });
    }

    if (typeof ingredients !== "string" || !ingredients.trim()) {
        return res.status(400).json({
            error: "Қажетті өнімдерді жаз."
        });
    }

    if (typeof instructions !== "string" ||
        instructions.trim().length < 20 ||
        instructions.trim().length > 500) {
        return res.status(400).json({
            error: "Дайындау жолы 20-500 таңба болуы керек."
        });
    }

    if (typeof author !== "string" ||
        !author.trim() || author.trim().length > 100) {
        return res.status(400).json({
            error: "Автордың атын дұрыс жаз."
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

    if (typeof email !== "string" ||
        email.length > 150 ||
        !emailPattern.test(email.trim())) {
        return res.status(400).json({
            error: "Электрондық поштаны дұрыс жаз."
        });
    }

    // Санаттарды қазақша сақтау
    const categoryNames = {
        breakfast: "Таңғы ас",
        lunch: "Түскі ас",
        dinner: "Кешкі ас",
        dessert: "Десерт"
    };

    try {
        const result = await pool.query(
            `INSERT INTO submissions
            (name, category, time, ingredients,
             instructions, author, email)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id`,
            [
                name.trim(),
                categoryNames[category],
                time,
                ingredients.trim(),
                instructions.trim(),
                author.trim(),
                email.trim()
            ]
        );

        res.status(201).json({
            message: "Рецепт сәтті сақталды!",
            id: result.rows[0].id
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Деректерді сақтау мүмкін болмады."
        });
    }
});

// GET — барлық ұсынылған рецепттерді алу
app.get("/api/submissions", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM submissions ORDER BY id DESC"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Database error"
        });
    }
});


// POST — жаңа рецепт қосу
app.post("/api/recipes", async (req, res) => {
    const {
        name, category, time, level, image, text, link = ""
    } = req.body || {};

    const categories = [
        "Таңғы ас", "Түскі ас", "Кешкі ас", "Десерт"
    ];

    const levels = ["Оңай", "Орташа", "Қиын"];

    // Серверлік валидация
    if (typeof name !== "string" ||
        !name.trim() || name.trim().length > 100) {
        return res.status(400).json({
            error: "Тағамның атауын дұрыс жаз."
        });
    }

    if (!categories.includes(category)) {
        return res.status(400).json({
            error: "Санатты дұрыс таңда."
        });
    }

    if (!Number.isInteger(time) || time < 1 || time > 300) {
        return res.status(400).json({
            error: "Уақыт 1-300 минут аралығында болуы керек."
        });
    }

    if (!levels.includes(level)) {
        return res.status(400).json({
            error: "Күрделілік деңгейін таңда."
        });
    }

    if (typeof image !== "string" ||
        !/^https?:\/\/[^\s]+$/i.test(image.trim())) {
        return res.status(400).json({
            error: "Суреттің дұрыс сілтемесін жаз."
        });
    }

    if (typeof text !== "string" || !text.trim()) {
        return res.status(400).json({
            error: "Рецепт сипаттамасын жаз."
        });
    }

    if (typeof link !== "string" ||
        (link !== "" &&
         !/^details\.html#[a-zA-Z0-9_-]+$/.test(link))) {
        return res.status(400).json({
            error: "Рецепт сілтемесі дұрыс емес."
        });
    }

    try {
        const result = await pool.query(
            `INSERT INTO recipes
            (name, category, time, level, image, text, link)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [
                name.trim(),
                category,
                time,
                level,
                image.trim(),
                text.trim(),
                link
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Рецептті қосу мүмкін болмады."
        });
    }
});

// DELETE — рецептті өшіру
app.delete("/api/recipes/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(404).json({
            error: "Рецепт табылмады."
        });
    }

    try {
        const result = await pool.query(
            "DELETE FROM recipes WHERE id = $1 RETURNING id",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: "Рецепт табылмады."
            });
        }

        res.status(204).end();

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Рецептті өшіру мүмкін болмады."
        });
    }
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
