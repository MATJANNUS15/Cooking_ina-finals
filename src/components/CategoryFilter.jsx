import React from 'react'

const categories = [
  'All',
  'Main Dish',
  'Dessert',
  'Street Food',
  'Seafood',
  'Breakfast',
  'Vegetable',
]

const difficulties = ['Any', 'Easy', 'Medium', 'Challenging']

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
  difficulty,
  onDifficultyChange,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            className={`pill text-xs sm:text-sm ${
              selectedCategory === cat
                ? 'bg-ina-terracotta text-ina-cream border-ina-terracotta'
                : ''
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div>
        <label className="text-xs font-medium text-ina-brown/70 dark:text-ina-cream/70">
          Difficulty:{' '}
          <select
            value={difficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            className="rounded-full border border-ina-brown/20 bg-ina-cream/90 px-3 py-1 text-xs outline-none focus:border-ina-terracotta focus:ring-2 focus:ring-ina-terracotta/30 dark:bg-ina-deep/80 dark:text-ina-cream"
          >
            {difficulties.map((diff) => (
              <option key={diff} value={diff}>
                {diff}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}
