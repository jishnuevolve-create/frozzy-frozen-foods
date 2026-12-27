/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Sampled from the FROZZY logo: deep green and cream
        forest: { DEFAULT: "#004D3D", deep: "#003D30", ink: "#002A21" },
        cream: "#FDF5E6",
        sage: "#E2ECDF", // light tint of the logo green, for alternate sections
        moss: "#2F6B55", // mid green for small text on light backgrounds
        gold: "#D8B979", // small accent
        charcoal: "#24302B",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        serif: ['"DM Serif Display"', "Georgia", "serif"], // logo wordmark and hero headline
        sans: ["Figtree", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "84rem" },
      borderRadius: { card: "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgba(0,42,33,.05), 0 16px 36px -18px rgba(0,42,33,.22)",
        lift: "0 2px 4px rgba(0,42,33,.08), 0 30px 60px -20px rgba(0,42,33,.38)",
      },
    },
  },
  plugins: [],
};
