// Search for a recipe by name.
document.getElementById("detailSearchButton").addEventListener("click", function() {
    const recipeName = document.getElementById("detailSearch").value;
    searchRecipeDetails(recipeName);
});

// Search the API for recipe details.
function searchRecipeDetails(recipeName) {
    document.getElementById("detailMessage").textContent = "Loading recipe...";

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + recipeName)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if (data.meals == null) {
            document.getElementById("detailMessage").textContent = "Recipe not found.";
            document.getElementById("recipeInformation").innerHTML = "";
        } else {
            displayRecipeDetails(data.meals[0]);
        }
    })
    .catch(function(error) {
        document.getElementById("detailMessage").textContent = "Could not load recipe details.";
        console.log(error);
    });
}

// Display the selected recipe information.
function displayRecipeDetails(recipe) {
    currentRecipe = {
        id: recipe.idMeal,
        name: recipe.strMeal,
        category: recipe.strCategory,
        image: recipe.strMealThumb
    };

    const recipeInformation = document.getElementById("recipeInformation");
    // Use jQuery only for the recipe details animation.
    $(recipeInformation).stop(true, true).hide();
    recipeInformation.innerHTML = "";
    document.getElementById("detailMessage").textContent = "Recipe found.";

    const recipeName = document.createElement("h3");
    recipeName.textContent = recipe.strMeal;

    const recipeImage = document.createElement("img");
    recipeImage.src = recipe.strMealThumb;
    recipeImage.alt = recipe.strMeal;

    const category = document.createElement("p");
    category.textContent = "Category: " + recipe.strCategory;

    const ingredientHeading = document.createElement("h3");
    ingredientHeading.textContent = "Ingredients";

    const ingredientList = document.createElement("ul");

    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe["strIngredient" + i];
        const measure = recipe["strMeasure" + i];

        if (ingredient != null && ingredient != "") {
            const item = document.createElement("li");
            item.textContent = measure + " " + ingredient;
            ingredientList.appendChild(item);
        }
    }

    const instructionHeading = document.createElement("h3");
    instructionHeading.textContent = "Instructions";

    const instructions = document.createElement("p");
    instructions.textContent = recipe.strInstructions;

    recipeInformation.appendChild(recipeName);
    recipeInformation.appendChild(recipeImage);
    recipeInformation.appendChild(category);
    recipeInformation.appendChild(ingredientHeading);
    recipeInformation.appendChild(ingredientList);
    recipeInformation.appendChild(instructionHeading);
    recipeInformation.appendChild(instructions);
    $(recipeInformation).fadeIn(500);
}
// Load one example recipe when this page opens.
searchRecipeDetails("Arrabiata");
