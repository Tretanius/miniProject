// Get the elements from the page.
const searchButton = document.getElementById("searchButton");
const categoryButton = document.getElementById("categoryButton");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");

// Search when the user clicks the Search button.
searchButton.addEventListener("click", function() {
    const searchText = searchInput.value;
    searchRecipes(searchText);
});

// Filter when the user clicks the Filter button.
categoryButton.addEventListener("click", function() {
    const category = categorySelect.value;

    if (category == "") {
        searchRecipes("chicken");
    } else {
        filterRecipes(category);
    }
});

// Load the category names from the API.
function loadCategories() {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        displayCategories(data.categories);
    })
    .catch(function(error) {
        console.log(error);
    });
}

// Add categories to the select element.
function displayCategories(categories) {
    const categorySelect = document.getElementById("categorySelect");

    for (let i = 0; i < categories.length; i++) {
        const option = document.createElement("option");
        option.value = categories[i].strCategory;
        option.textContent = categories[i].strCategory;
        categorySelect.appendChild(option);
    }
}

// Search meals by name using Fetch.
function searchRecipes(searchText) {
    document.getElementById("resultsMessage").textContent = "Searching...";

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + searchText)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        displayRecipes(data.meals);
    })
    .catch(function(error) {
        document.getElementById("resultsMessage").textContent = "There was a problem loading recipes.";
        console.log(error);
    });
}

// Filter meals by category using Fetch.
function filterRecipes(category) {
    document.getElementById("resultsMessage").textContent = "Loading category...";

    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=" + category)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        displayRecipes(data.meals);
    })
    .catch(function(error) {
        document.getElementById("resultsMessage").textContent = "There was a problem loading this category.";
        console.log(error);
    });
}

// Display recipe objects as cards on the page.
function displayRecipes(meals) {
    const recipeResults = document.getElementById("recipeResults");
    const resultsMessage = document.getElementById("resultsMessage");
    recipeResults.innerHTML = "";

    if (meals == null) {
        resultsMessage.textContent = "No recipes found. Try another search.";
        return;
    }

    resultsMessage.textContent = "Recipes found: " + meals.length;

    for (let i = 0; i < meals.length; i++) {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe-card";

        const recipeImage = document.createElement("img");
        recipeImage.src = meals[i].strMealThumb;
        recipeImage.alt = meals[i].strMeal;

        const recipeName = document.createElement("h3");
        recipeName.textContent = meals[i].strMeal;


        const detailsLink = document.createElement("a");
        detailsLink.href = "recipe-details.html";
        detailsLink.textContent = "Open Recipe Details";

        recipeCard.appendChild(recipeImage);
        recipeCard.appendChild(recipeName);
        recipeCard.appendChild(detailsLink);
        // Fade in each recipe card after adding it to the page.
        $(recipeCard).hide();
        recipeResults.appendChild(recipeCard);
        $(recipeCard).fadeIn(400);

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

// Load categories and an example search when the page opens.
loadCategories();
searchRecipes("chicken");
