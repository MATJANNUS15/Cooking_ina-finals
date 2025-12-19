import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import recipes from '../data/recipes.js'
import RecipeCard from '../components/RecipeCard.jsx'

export default function Home() {
  const featured = recipes.slice(0, 4)

  // ======================================
  // RIGHT-SIDE SQUARE CAROUSEL IMAGES
  // ======================================
  const carouselImages = [
    "/images/beef-kare-kare.png",
    "/images/pork-adobo.png",
    "/images/pork-sinigang.png",
    "/images/bicol-express.png",
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [carouselImages.length])

  return (
    <main>

      {/* ========================================================= */}
      {/* HERO SECTION WITH VIDEO BACKGROUND */}
      {/* ========================================================= */}
      <section className="relative h-[80vh] lg:h-[85vh] border-b border-ina-brown/10 overflow-hidden">

        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/video/cooking_background.mp4" type="video/mp4" />
        </video>

        {/* Gradient for text readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/65 via-black/35 to-transparent" />

        {/* Pattern overlay */}
        <div
          className="
            absolute inset-0 z-[1]
            bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)]
            bg-[length:14px_14px]
            dark:bg-ina-deep/60
          "
        />

        {/* HERO CONTENT */}
        <div className="relative z-10 h-full flex">
          <div className="container-page flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 w-full h-full">

            {/* ====================================== */}
            {/* LEFT TEXT BLOCK */}
            {/* ====================================== */}
            <div className="max-w-2xl space-y-6 flex-1 py-10 lg:py-0">

              <p className="inline-flex items-center gap-2 rounded-full bg-ina-cream/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-ina-terracotta shadow">
                <span>🇵🇭</span> Filipino Kitchen at Home
              </p>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-tight text-ina-cream drop-shadow-lg">
                Learn Filipino Cooking{' '}
                <span className="text-ina-terracotta">with Ina</span>
              </h1>

              <p className="text-sm sm:text-base text-ina-cream/85 max-w-xl drop-shadow-md">
                Discover classic ulam, warm breakfasts, and colorful desserts.
                Each recipe comes with clear steps, ingredients, and nutrition info so you
                can cook confidently in your own kusina.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/recipes" className="btn-primary">
                  Start Cooking
                </Link>
                <div className="flex flex-col text-xs text-ina-cream/75">
                  <span>🍚 20+ curated Filipino recipes</span>
                  <span>🍽️ With categories, search, and favorites</span>
                </div>
              </div>

            </div>

            {/* ====================================== */}
            {/* RIGHT-SIDE SQUARE CAROUSEL (Bigger + Animation) */}
            {/* ====================================== */}
            <div className="flex-1 flex justify-center">
              <div
                className="
                  relative 
                  w-80 h-80      /* Bigger square */
                  rounded-xl     /* Square with rounded corners */
                  overflow-hidden 
                  shadow-2xl shadow-black/40 
                  border border-white/20 
                  backdrop-blur-md 
                  bg-white/10
                  animate-float-slow
                "
              >
                {carouselImages.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt="Featured dish"
                    className={`
                      absolute inset-0 w-full h-full object-cover 
                      transition-opacity duration-700
                      ${index === current ? "opacity-100" : "opacity-0"}
                    `}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FEATURED RECIPES SECTION */}
      {/* ========================================================= */}
      <section className="py-16 lg:py-20">
        <div className="container-page">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="section-title">Featured Recipes</h2>
            <Link
              to="/recipes"
              className="text-xs font-medium text-ina-terracotta hover:underline"
            >
              View all recipes →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
