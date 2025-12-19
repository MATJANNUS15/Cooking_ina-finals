import React from 'react'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function FavoriteButton({ recipeId }) {
  const { favorites, toggleFavorite } = useFavorites()
  const isFav = favorites.includes(recipeId)

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        toggleFavorite(recipeId)
      }}
      className="inline-flex items-center gap-1 rounded-full bg-ina-light-alt/80 px-3 py-1 text-xs font-medium text-ina-brown hover:bg-ina-terracotta hover:text-ina-cream dark:bg-ina-deep/80 dark:text-ina-cream/90"
    >
      <span>{isFav ? '♥' : '♡'}</span>
      <span>{isFav ? 'Saved' : 'Save'}</span>
    </button>
  )
}
