# 🍳 Recipe Book Web Application

A responsive, multi-page web application for discovering, managing, and organizing your favorite recipes. Built with vanilla HTML, CSS, and JavaScript, this project allows users to browse recipes, add their own culinary creations, save favorites, and generate a handy shopping list.

---

## ✨ Features

* **Home Page (`index.html`):** Welcoming landing page featuring highlighted or featured recipes.
* **Browse Recipes (`recipes.html`):** Explore the full collection of available recipes.
* **Recipe Details (`recipe-details.html`):** View complete instructions, preparation steps, and required ingredients for a specific dish.
* **Add New Recipe (`add-recipe.html`):** User-friendly form to create and add custom recipes to the collection.
* **Favourites (`favourites.html`):** Save and quickly access your most-loved recipes.
* **Shopping List (`shopping-list.html`):** Manage and check off ingredients needed for your upcoming meals.
* **Responsive Design:** Includes layouts adapted for Desktop, Tablet, and Mobile devices (see the `/wireframes` folder for design mockups).

---

## 🛠️ Technologies Used

* **HTML5:** Semantic structure across multiple pages.
* **CSS3:** Modular stylesheets (`common.css` plus page-specific CSS files) for custom styling and responsive layouts.
* **JavaScript (ES6+):** Vanilla JS for dynamic DOM manipulation, state management (e.g., LocalStorage for favorites/shopping lists), and interactive features.

---

## 📁 Project Structure

```text
miniProject/
├── .vscode/
│   └── launch.json          # VS Code debugging/launch configuration
├── css/                     # Stylesheets
│   ├── add-recipe.css
│   ├── common.css           # Shared styles (navbar, footer, typography)
│   ├── favourites.css
│   ├── home.css
│   ├── recipe-details.css
│   ├── recipes.css
│   └── shopping-list.css
├── images/                  # Static image assets for recipes and UI
├── js/                      # JavaScript logic per page
│   ├── add-recipe.js
│   ├── favourites.js
│   ├── home.js
│   ├── recipe-details.js
│   ├── recipes.js
│   └── shopping-list.js
├── wireframes/              # UI/UX design mockups (Desktop, Tablet, Mobile)
├── add-recipe.html          # Page to submit a new recipe
├── favourites.html          # Saved recipes page
├── index.html               # Main landing page
├── recipe-details.html      # Single recipe view
├── recipes.html             # All recipes catalog
├── shopping-list.html       # Interactive shopping list
└── README.md                # Project documentation
```

---

## 🚀 How to Run the Project

Since this project is built with vanilla HTML, CSS, and JavaScript, no complex build tools or backend servers are required. You can run it locally in a few simple ways:

### Option 1: Using VS Code Live Server (Recommended)
1. Clone the repository to your local machine:
   ```bash
   git clone <your-repository-url>
   ```
2. Open the `miniProject` folder in **Visual Studio Code**.
3. Install the **Live Server** extension (if you haven't already).
4. Right-click on `index.html` and select **"Open with Live Server"**, or press `F5` using the included `.vscode/launch.json` configuration.

### Option 2: Direct Browser Opening
1. Download or clone the repository.
2. Navigate to the `miniProject` directory on your computer.
3. Double-click on `index.html` to open it directly in your default web browser.

---

## 🎨 Wireframes

Design mockups for desktop, tablet, and mobile views are available in the `wireframes/` directory, showcasing the planning and responsive layout structure of the application.