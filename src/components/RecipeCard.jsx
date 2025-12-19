import React from 'react'
import { Link } from 'react-router-dom'
import FavoriteButton from './FavoriteButton.jsx'

export default function RecipeCard({ recipe }) {
  return (
    <Link
      to={`/recipes/${recipe.id}`}
      className="card flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-transform"
    >
      <div className="relative h-44 overflow-hidden bg-ina-brown/20">
        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}
        {!recipe.image && (
          <div className="flex h-full w-full items-center justify-center bg-ina-brown/10 text-6xl">
            🍲
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="pill bg-ina-cream/90 text-xs font-semibold text-ina-brown">
            {recipe.category}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-heading font-semibold text-ina-brown dark:text-ina-cream">
            {recipe.name}
          </h3>
        </div>
        <p className="line-clamp-2 text-xs text-ina-brown/75 dark:text-ina-cream/80">
          {recipe.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-ina-brown/70 dark:text-ina-cream/70">
          <div className="flex flex-wrap gap-2">
            <span className="pill">{recipe.cookTime}</span>
            <span className="pill">{recipe.difficulty}</span>
          </div>
          <FavoriteButton recipeId={recipe.id} />
        </div>
      </div>
    </Link>
  )
}
