import React from 'react'
import recipes from '../data/recipes.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import RecipeCard from '../components/RecipeCard.jsx'
import { Link } from 'react-router-dom'

export default function Favorites() {
  const { favorites } = useFavorites()
  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id))

  return (
    <main className="py-10">
      <div className="container-page space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="section-title">Saved Recipes</h1>
            <p className="text-sm text-ina-brown/80 dark:text-ina-cream/80">
              Bookmark dishes you love or want to try soon. Your favorites are stored
              in this browser only.
            </p>
          </div>
        </div>

        {favoriteRecipes.length === 0 ? (
          <div className="card p-6 text-sm text-ina-brown/80 dark:text-ina-cream/80">
            <p className="mb-3">
              You haven&apos;t saved any recipes yet. Browse the recipes and tap the
              <span className="mx-1">♡</span> button to keep them here.
            </p>
            <Link to="/recipes" className="btn-primary">
              Browse recipes
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
