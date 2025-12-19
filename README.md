# Cooking Ina – Filipino Recipes (Frontend Project)

This is a **React + Vite + Tailwind CSS** frontend project that showcases Filipino dishes and desserts.

## Features

- Home page with hero banner and featured recipes
- Recipes listing with:
  - Category filter (Main Dish, Dessert, Street Food, Seafood, Breakfast, Vegetable)
  - Search bar
  - Difficulty filter
- Recipe details page with:
  - Ingredients list
  - Step-by-step instructions
  - Nutrition info (approximate)
  - Cooking time, servings, and tags
  - "Save to Favorites" button
- Favorites page (stored in `localStorage` only)
- Dark mode toggle (also stored in `localStorage`)
- Responsive UI with a Filipino-inspired theme

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build
   ```

You can edit recipes in `src/data/recipes.js`.
