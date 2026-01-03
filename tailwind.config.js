/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'garage-primary': '#1e40af',
        'garage-secondary': '#7c3aed',
        'spot-available': '#10b981',
        'spot-occupied': '#ef4444',
        'spot-selected': '#f59e0b',
      },
    },
  },
  plugins: [],
}
