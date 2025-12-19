import React from 'react'

export default function About() {
  return (
    <main className="py-10">
      <div className="container-page space-y-6 max-w-3xl">
        <h1 className="section-title">About Cooking Ina</h1>
        <div className="card p-6 space-y-4 text-sm text-ina-brown/85 dark:text-ina-cream/85">
          <p>
            <span className="font-heading font-semibold">Cooking Ina</span> is a
            learning project built with React, Vite, and Tailwind CSS to celebrate
            Filipino food. The goal is to make it easy for anyone—students, OFWs,
            or curious food lovers—to cook classic Filipino dishes at home.
          </p>
          <p>
            Every recipe is tagged by category, difficulty, and approximate nutrition
            values. Features like search, filters, dark mode, and favorites are here
            to make the browsing experience feel like a real recipe website.
          </p>
          <p>
            This project focuses on the <span className="font-semibold">frontend</span>{' '}
            only. No user accounts or real database are used—recipes are stored in a
            simple JavaScript file, and favorites are saved locally in your browser.
          </p>
          <p>
            You can extend this project further by connecting it to a backend,
            adding your family recipes, or translating the interface fully to
            Filipino.
          </p>
          <p className="text-xs text-ina-brown/70 dark:text-ina-cream/70">
            Technologies used: React, React Router, Vite, Tailwind CSS, localStorage,
            and responsive design.
          </p>
        </div>
      </div>
    </main>
  )
}
