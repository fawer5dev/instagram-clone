/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'ig-primary': '#0095f6',
        'ig-primary-hover': '#1877f2',
        'ig-secondary': '#8e8e8e',
        'ig-border': '#dbdbdb',
        'ig-background': '#fafafa',
        'ig-error': '#ed4956'
      },
      fontFamily: {
        'instagram': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}
