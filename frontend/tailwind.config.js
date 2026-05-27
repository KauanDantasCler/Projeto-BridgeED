/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Mapeamos os nomes das classes para as variáveis CSS
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        destructive: 'var(--color-destructive)',
        'secondary-foreground': 'var(--color-secondary-foreground)',
      },
    },
  },
  plugins: [],
}