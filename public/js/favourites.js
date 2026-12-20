// favourites.js — ұнаған рецепттерді localStorage-та сақтау

// сақталған тізімді аламыз, болмаса бос массив
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

function isFavourite(id) {
    return favourites.includes(id);
}

function toggleFavourite(id) {
    if (isFavourite(id)) {
        favourites = favourites.filter(function (f) { return f !== id; });
    } else {
        favourites.push(id);
    }
    localStorage.setItem("favourites", JSON.stringify(favourites));
}
