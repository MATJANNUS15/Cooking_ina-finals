import React from 'react'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search recipes (adobo, dessert, chicken...)"
        className="
          w-full rounded-full px-4 py-2 text-sm

          /* Glassmorphism Light Mode */
          bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.08)]
          text-ina-brown placeholder:text-ina-brown/50

          /* Focus */
          focus:outline-none focus:ring-2 focus:ring-white/70

          /* Dark Mode Glass */
          dark:bg-white/10 dark:border-white/20
          dark:text-white dark:placeholder:text-neutral-300
          dark:focus:ring-amber-300/40
        "
      />

      <span
        className="
          pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg
          text-ina-brown/70 dark:text-amber-300
        "
      >
        🔍
      </span>
    </div>
  );
}

