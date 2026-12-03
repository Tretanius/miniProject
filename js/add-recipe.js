// Array for recipes added by the user on this page.
let userRecipes = [];

// Validate the form using normal HTML form validation and JavaScript.
document.getElementById("recipeForm").addEventListener("submit", function(event) {
    event.preventDefault();
    addRecipe();
});

// Add the form information to the recipes array.
function addRecipe() {
    const newRecipe = {
        name: document.getElementById("recipeName").value,
        category: document.getElementById("recipeCategory").value,
        difficulty: document.querySelector("input[name='difficulty']:checked").value,
        mainIngredient: document.getElementById("mainIngredient").value,
        ingredients: document.getElementById("ingredients").value,
        instructions: document.getElementById("instructions").value
    };

    userRecipes.push(newRecipe);
    displayUserRecipes();
    document.getElementById("formMessage").textContent = "Recipe added successfully.";
    // Use jQuery only to animate the success message.
    $("#formMessage").stop(true, true).hide().fadeIn(400);
    document.getElementById("recipeForm").reset();
}

// Display the user-created recipe objects on the page.
function displayUserRecipes() {
    const userRecipeResults = document.getElementById("userRecipeResults");
    userRecipeResults.innerHTML = "";

    for (let i = 0; i < userRecipes.length; i++) {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe-card";

        const recipeName = document.createElement("h3");
        recipeName.textContent = userRecipes[i].name;

        const recipeCategory = document.createElement("p");
        recipeCategory.textContent = "Category: " + userRecipes[i].category;

        const recipeDifficulty = document.createElement("p");
        recipeDifficulty.textContent = "Difficulty: " + userRecipes[i].difficulty;

        const recipeIngredient = document.createElement("p");
        recipeIngredient.textContent = "Main ingredient: " + userRecipes[i].mainIngredient;

        const recipeInstructions = document.createElement("p");
        recipeInstructions.textContent = userRecipes[i].instructions;

        recipeCard.appendChild(recipeName);
        recipeCard.appendChild(recipeCategory);
        recipeCard.appendChild(recipeDifficulty);
        recipeCard.appendChild(recipeIngredient);
        recipeCard.appendChild(recipeInstructions);
        // Use jQuery only for the new recipe card animation.
        $(recipeCard).hide();
        userRecipeResults.appendChild(recipeCard);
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
