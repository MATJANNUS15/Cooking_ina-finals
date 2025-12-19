import React from 'react'
import recipes from '../data/recipes.js'
import RecipeCard from '../components/RecipeCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'

export default function Recipes() {
  const [search, setSearch] = React.useState('')
  const [category, setCategory] = React.useState('All')
  const [difficulty, setDifficulty] = React.useState('Any')

  const filtered = React.useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesCategory =
        category === 'All' || recipe.category === category
      const matchesDifficulty =
        difficulty === 'Any' || recipe.difficulty === difficulty
      const haystack = (
        recipe.name +
        ' ' +
        recipe.description +
        ' ' +
        (recipe.tags || []).join(' ') +
        ' ' +
        recipe.category
      )
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, '')
      const needle = search.toLowerCase().trim()
      const matchesSearch = needle
        ? haystack.includes(needle.replace(/[^a-z0-9 ]/g, ''))
        : true

      return matchesCategory && matchesDifficulty && matchesSearch
    })
  }, [search, category, difficulty])

  return (
    <main className="py-10">
      <div className="container-page space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="section-title">All Recipes</h1>
            <p className="text-sm text-ina-brown/80 dark:text-ina-cream/80 max-w-2xl">
              Browse ulam, breakfast, seafood, and desserts. Use the filters and
              search bar to quickly find a recipe you can cook today.
            </p>
          </div>
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <CategoryFilter
          selectedCategory={category}
          onCategoryChange={setCategory}
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
        />
        <p className="text-xs text-ina-brown/60 dark:text-ina-cream/60">
          Showing <span className="font-semibold">{filtered.length}</span> of{' '}
          {recipes.length} recipes
        </p>
        {filtered.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-ina-light-alt/80 p-4 text-sm text-ina-brown/80 dark:bg-ina-deep/80 dark:text-ina-cream/80">
            No recipes matched your search. Try removing some filters or search for
            something more general like <span className="font-semibold">adobo</span> or{' '}
            <span className="font-semibold">dessert</span>.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
