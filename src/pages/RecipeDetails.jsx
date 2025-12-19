import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import recipes from '../data/recipes.js'
import FavoriteButton from '../components/FavoriteButton.jsx'
import StarRating from "../components/StarRating.jsx";

export default function RecipeDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const recipe = recipes.find((r) => r.id === id)

  if (!recipe) {
    return (
      <main className="py-10">
        <div className="container-page space-y-4">
          <p className="text-sm">Recipe not found.</p>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-primary"
          >
            Go back
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="py-10">
      <div className="container-page space-y-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="text-xs text-ina-brown/70 hover:text-ina-terracotta dark:text-ina-cream/70"
        >
          ← Back to recipes
        </button>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <article className="space-y-6">
            <div className="card overflow-hidden">
              <div className="relative h-64 sm:h-72 md:h-80">
                {recipe.image ? (
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-ina-brown/10 text-7xl">
                    🍲
                  </div>
                )}
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="pill bg-ina-cream/95 text-xs font-semibold">
                    {recipe.category}
                  </span>
                  <span className="pill bg-ina-cream/95">{recipe.difficulty}</span>
                  <span className="pill bg-ina-cream/95">{recipe.cookTime}</span>
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="font-heading text-3xl font-semibold text-ina-brown dark:text-ina-cream">
                      {recipe.name}
                    </h1>
                    <p className="text-xs text-ina-brown/70 dark:text-ina-cream/70">
                      Serves {recipe.servings} · Great for {recipe.tags?.join(', ')}
                    </p>
                  </div>
                  <FavoriteButton recipeId={recipe.id} />
                </div>

                <p className="text-sm text-ina-brown/85 dark:text-ina-cream/85">
                  {recipe.description}
                </p>

                {/* ⭐ Star Rating Section */}
                <StarRating recipeId={recipe.id} />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <section className="card p-5 sm:p-6">
                <h2 className="mb-3 font-heading text-xl font-semibold text-ina-brown dark:text-ina-cream">
                  Ingredients
                </h2>
                <ul className="space-y-2 text-sm text-ina-brown/85 dark:text-ina-cream/85">
                  {recipe.ingredients.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-1 text-ina-terracotta">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card p-5 sm:p-6">
                <h2 className="mb-3 font-heading text-xl font-semibold text-ina-brown dark:text-ina-cream">
                  Cooking Steps
                </h2>
                <ol className="space-y-3 text-sm text-ina-brown/85 dark:text-ina-cream/85">
                  {recipe.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-0.5 h-6 w-6 flex-shrink-0 rounded-full bg-ina-terracotta/90 text-center text-xs font-bold leading-6 text-ina-cream">
                        {idx + 1}
                      </span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </article>

          <aside className="space-y-6">
            <section className="card p-5 sm:p-6">
              <h2 className="mb-3 font-heading text-xl font-semibold text-ina-brown dark:text-ina-cream">
                Nutrition Info (per serving)
              </h2>
              <p className="mb-2 text-xs text-ina-brown/70 dark:text-ina-cream/70">
                Approximate values. Adjustments may vary depending on ingredients.
              </p>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-ina-light-alt/80 p-3 dark:bg-ina-deep/80">
                  <dt className="text-xs text-ina-brown/70 dark:text-ina-cream/70">
                    Calories
                  </dt>
                  <dd className="text-lg font-semibold text-ina-brown dark:text-ina-cream">
                    {recipe.nutrition?.calories ?? '—'}
                    <span className="ml-1 text-xs font-normal">kcal</span>
                  </dd>
                </div>

                <div className="rounded-2xl bg-ina-light-alt/80 p-3 dark:bg-ina-deep/80">
                  <dt className="text-xs text-ina-brown/70 dark:text-ina-cream/70">
                    Protein
                  </dt>
                  <dd className="text-lg font-semibold text-ina-brown dark:text-ina-cream">
                    {recipe.nutrition?.protein ?? '—'}
                    <span className="ml-1 text-xs font-normal">g</span>
                  </dd>
                </div>

                <div className="rounded-2xl bg-ina-light-alt/80 p-3 dark:bg-ina-deep/80">
                  <dt className="text-xs text-ina-brown/70 dark:text-ina-cream/70">
                    Carbs
                  </dt>
                  <dd className="text-lg font-semibold text-ina-brown dark:text-ina-cream">
                    {recipe.nutrition?.carbs ?? '—'}
                    <span className="ml-1 text-xs font-normal">g</span>
                  </dd>
                </div>

                <div className="rounded-2xl bg-ina-light-alt/80 p-3 dark:bg-ina-deep/80">
                  <dt className="text-xs text-ina-brown/70 dark:text-ina-cream/70">
                    Fat
                  </dt>
                  <dd className="text-lg font-semibold text-ina-brown dark:text-ina-cream">
                    {recipe.nutrition?.fat ?? '—'}
                    <span className="ml-1 text-xs font-normal">g</span>
                  </dd>
                </div>
              </dl>
            </section>

            <section className="card p-5 sm:p-6 text-sm text-ina-brown/80 dark:text-ina-cream/80">
              <h2 className="mb-3 font-heading text-xl font-semibold text-ina-brown dark:text-ina-cream">
                Tips from Ina
              </h2>
              <ul className="space-y-2">
                <li>• Read all steps once before starting to cook.</li>
                <li>• Prepare and measure ingredients ahead (mis-en-place).</li>
                <li>• Adjust seasoning slowly—taste as you go.</li>
                <li>• Pair this dish with freshly cooked garlic rice.</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}
