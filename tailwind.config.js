/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'ina-light': '#f5e9d5',
        'ina-light-alt': '#f2ddc0',
        'ina-brown': '#6b3b25',
        'ina-brown-soft': '#8a5032',
        'ina-terracotta': '#c0633b',
        'ina-gold': '#d9a441',
        'ina-cream': '#fff7ea',
        'ina-deep': '#2b1810'
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 18px 40px rgba(0,0,0,0.18)'
      },
      backgroundImage: {
        'banig': 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)',
      }
    }
  },
  plugins: []
}
