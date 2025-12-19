import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import DarkModeToggle from './DarkModeToggle.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/recipes', label: 'All Recipes' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const [open, setOpen] = React.useState(false)

  const baseLink =
    'text-sm font-medium tracking-wide px-3 py-2 rounded-full transition-colors'
  const activeClass = 'bg-ina-terracotta text-ina-cream'
  const inactiveClass =
    'text-ina-brown/80 hover:bg-ina-light-alt hover:text-ina-brown dark:text-ina-cream/80 dark:hover:bg-ina-deep'

  return (
    <header className="sticky top-0 z-40 border-b border-ina-brown/10 bg-ina-light/80 backdrop-blur-md dark:bg-ina-deep/80">
      <nav className="container-page flex items-center justify-between py-3">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-full border border-ina-terracotta/30 bg-ina-light-alt/70 px-3 py-1 shadow-sm"
        >
          <span className="text-xl">🍲</span>
          <span className="font-heading text-lg font-semibold text-ina-brown dark:text-ina-cream">
            Cooking Ina
          </span>
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${baseLink} ${isActive ? activeClass : inactiveClass}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <DarkModeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <DarkModeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ina-brown/20 bg-ina-light-alt/70 text-ina-brown dark:bg-ina-deep dark:text-ina-cream/80"
          >
            <span className="text-xl">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-ina-brown/10 bg-ina-light-alt/90 px-4 pb-4 pt-2 shadow-md dark:bg-ina-deep/95 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? activeClass : inactiveClass}`
              }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
