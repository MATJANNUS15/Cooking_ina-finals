import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ina-brown/10 bg-ina-light-alt/80 py-6 dark:bg-ina-deep/90">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-xs text-ina-brown/70 sm:flex-row dark:text-ina-cream/70">
        <div>
          <p className="font-heading text-sm text-ina-brown dark:text-ina-cream">
            Cooking Ina
          </p>
          <p>Learn Filipino dishes from your own kusina.</p>
        </div>
        <div className="flex gap-4">
          <Link to="/about" className="hover:underline">
            About
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            Source (Demo)
          </a>
        </div>
      </div>
    </footer>
  )
}
