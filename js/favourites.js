// Example array of recipe objects for this page.
let favouriteRecipes = [
    { id: 1, name: "Chicken Teriyaki", category: "Chicken" },
    { id: 2, name: "Tomato Pasta", category: "Pasta" },
    { id: 3, name: "Vegetable Soup", category: "Vegetarian" },
    { id: 4, name: "Beef Stroganoff", category: "Beef" },
    { id: 5, name: "Garlic Butter Shrimp", category: "Seafood" },
    { id: 6, name: "Margherita Pizza", category: "Vegetarian" },
    { id: 7, name: "Chicken Alfredo", category: "Chicken" },
    { id: 8, name: "Greek Salad", category: "Vegetarian" },
    { id: 9, name: "Beef Tacos", category: "Beef" },
    { id: 10, name: "Salmon with Lemon", category: "Seafood" },
    { id: 11, name: "Mushroom Risotto", category: "Vegetarian" },
    { id: 12, name: "Carbonara", category: "Pasta" },
    { id: 13, name: "Chicken Curry", category: "Chicken" },
    { id: 14, name: "Pancakes", category: "Dessert" },
    { id: 15, name: "Chocolate Brownies", category: "Dessert" }
];

// Display all favourite recipes when the page opens.
displayFavourites(favouriteRecipes);

// Search button uses a JavaScript event listener.
document.getElementById("favouriteSearchButton").addEventListener("click", function() {
    const searchText = document.getElementById("favouriteSearch").value;
    searchFavourites(searchText);
});

// Show all favourites when the button is clicked.
document.getElementById("showAllButton").addEventListener("click", function() {
    displayFavourites(favouriteRecipes);
});

// Display the recipe objects in the array.
function displayFavourites(recipes) {
    const favouriteResults = document.getElementById("favouriteResults");
    favouriteResults.innerHTML = "";

    document.getElementById("favouriteCount").textContent = "Number of favourites: " + recipes.length;

    if (recipes.length == 0) {
        favouriteResults.textContent = "There are no favourite recipes.";
        return;
    }

    for (let i = 0; i < recipes.length; i++) {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe-card";

        const recipeName = document.createElement("h3");
        recipeName.textContent = recipes[i].name;

        const recipeCategory = document.createElement("p");
        recipeCategory.textContent = "Category: " + recipes[i].category;

        const deleteButton = document.createElement("button");
        deleteButton.className = "favourite-delete";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            deleteFavourite(recipes[i].id);
        });

        recipeCard.appendChild(recipeName);
        recipeCard.appendChild(recipeCategory);
        recipeCard.appendChild(deleteButton);
        // Use jQuery only for the card entrance animation.
        $(recipeCard).hide();
        favouriteResults.appendChild(recipeCard);
        $(recipeCard).slideDown(350);

        // Small hover animation: lift the card when the mouse enters.
        $(recipeCard).hover(
            function() {
                $(this).stop().animate({ marginTop: "-8px", opacity: 0.92 }, 180);
            },
            function() {
                $(this).stop().animate({ marginTop: "0px", opacity: 1 }, 180);
            }
        );
    }
}

// Search the favourites array by recipe name.
function searchFavourites(searchText) {
    let foundRecipes = [];

    for (let i = 0; i < favouriteRecipes.length; i++) {
        if (favouriteRecipes[i].name == searchText) {
            foundRecipes.push(favouriteRecipes[i]);
        }
    }

    displayFavourites(foundRecipes);
}

// Delete a recipe from the original favourites array.
function deleteFavourite(recipeId) {
    for (let i = 0; i < favouriteRecipes.length; i++) {
        if (favouriteRecipes[i].id == recipeId) {
            favouriteRecipes.splice(i, 1);
            break;
        }
    }

    displayFavourites(favouriteRecipes);
}
