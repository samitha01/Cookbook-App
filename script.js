// Get elements
const recipeNameInput = document.getElementById("recipeName");
const recipeIngredientsInput = document.getElementById("recipeIngredients");
const recipeStepsInput = document.getElementById("recipeSteps");
const addRecipeButton = document.getElementById("addRecipeButton");
const recipeListDiv = document.getElementById("recipeList");

// Load recipes from localStorage or initialize empty array
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

// Function to save recipes to localStorage
function saveRecipes() {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

// Function to render all recipes
function renderRecipes() {
  recipeListDiv.innerHTML = "";
  recipes.forEach((recipe, index) => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
      <p><strong>Steps:</strong> ${recipe.steps}</p>
      <div class="card-buttons">
        <button onclick="editRecipe(${index})">Edit</button>
        <button onclick="deleteRecipe(${index})">Delete</button>
      </div>
    `;

    recipeListDiv.appendChild(card);
  });
}

// Add new recipe
addRecipeButton.onclick = () => {
  const name = recipeNameInput.value.trim();
  const ingredients = recipeIngredientsInput.value.trim();
  const steps = recipeStepsInput.value.trim();

  if (!name || !ingredients || !steps) {
    alert("Please fill in all fields!");
    return;
  }

  recipes.push({ name, ingredients, steps });
  saveRecipes();
  renderRecipes();

  // Clear inputs
  recipeNameInput.value = "";
  recipeIngredientsInput.value = "";
  recipeStepsInput.value = "";
};

// Delete recipe
function deleteRecipe(index) {
  if (confirm("Are you sure you want to delete this recipe?")) {
    recipes.splice(index, 1);
    saveRecipes();
    renderRecipes();
  }
}

// Edit recipe
function editRecipe(index) {
  const recipe = recipes[index];
  const newName = prompt("Edit Recipe Name:", recipe.name);
  if (newName === null) return; // cancel

  const newIngredients = prompt("Edit Ingredients (comma separated):", recipe.ingredients);
  if (newIngredients === null) return;

  const newSteps = prompt("Edit Steps:", recipe.steps);
  if (newSteps === null) return;

  recipes[index] = { name: newName, ingredients: newIngredients, steps: newSteps };
  saveRecipes();
  renderRecipes();
}

// Initial render
renderRecipes();
