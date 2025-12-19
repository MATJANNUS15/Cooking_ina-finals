import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'cooking-ina-theme'

export default function DarkModeToggle() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored) return stored === 'dark'
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = window.document.documentElement
    if (enabled) {
      root.classList.add('dark')
      window.localStorage.setItem(STORAGE_KEY, 'dark')
    } else {
      root.classList.remove('dark')
      window.localStorage.setItem(STORAGE_KEY, 'light')
    }
  }, [enabled])

  return (
    <button
      type="button"
      onClick={() => setEnabled((v) => !v)}
      aria-label="Toggle dark mode"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ina-brown/20 bg-ina-light-alt/70 text-ina-brown hover:bg-ina-terracotta hover:text-ina-cream dark:bg-ina-deep dark:text-ina-cream/80 transition-colors"
    >
      {enabled ? (
        <span className="text-lg">🌙</span>
      ) : (
        <span className="text-lg">☀️</span>
      )}
    </button>
  )
}
