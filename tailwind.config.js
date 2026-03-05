/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--color-brand-primary)",
          "primary-light": "var(--color-brand-primary-light)",
          "primary-dark": "var(--color-brand-primary-dark)",
          surface: "var(--color-brand-surface)",
          card: "var(--color-brand-card)",
          border: "var(--color-brand-border)",
          muted: "var(--color-brand-muted)",
        },
      },
      borderRadius: {
        "fame-sm": "var(--radius-fame-sm)",
        "fame-md": "var(--radius-fame-md)",
        "fame-lg": "var(--radius-fame-lg)",
        "fame-xl": "var(--radius-fame-xl)",
      },
      backgroundImage: {
        "brand-gradient": "var(--background-image-brand-gradient)",
      },
      transitionTimingFunction: {
        fame: "var(--ease-fame)",
      },
    },
  },
  plugins: [],
};
