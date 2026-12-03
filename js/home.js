// Load a few popular recipes from TheMealDB.
function loadHomeRecipes() {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        displayHomeRecipes(data.meals);
    })
    .catch(function(error) {
        document.getElementById("homeRecipes").textContent = "Recipes could not be loaded.";
        console.log(error);
    });
}

// Display the first three recipes on the home page.
function displayHomeRecipes(meals) {
    const homeRecipes = document.getElementById("homeRecipes");
    homeRecipes.innerHTML = "";

    if (meals == null) {
        homeRecipes.textContent = "No recipes found.";
        return;
    }

    for (let i = 0; i < meals.length && i < 3; i++) {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe-card";

        const recipeImage = document.createElement("img");
        recipeImage.src = meals[i].strMealThumb;
        recipeImage.alt = meals[i].strMeal;

        const recipeName = document.createElement("h3");
        recipeName.textContent = meals[i].strMeal;

        const recipeLink = document.createElement("a");
        recipeLink.href = "recipes.html";
        recipeLink.textContent = "Explore recipes";

        recipeCard.appendChild(recipeImage);
        recipeCard.appendChild(recipeName);
        recipeCard.appendChild(recipeLink);
        // Use jQuery only for the card entrance animation.
        $(recipeCard).hide();
        homeRecipes.appendChild(recipeCard);
        $(recipeCard).slideDown(400);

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

loadHomeRecipes();
