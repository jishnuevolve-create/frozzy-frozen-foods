/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B2747", deep: "#071B35", ink: "#041226" },
        cyan: "#4CC3E0", // icy highlight, for dark backgrounds
        glacier: "#0B6B8A", // same hue, dark enough for text on white
        ice: "#E8F3F8",
        frost: "#F7FBFD",
        crumb: "#F4AB45", // warm golden accent
        charcoal: "#1E2832",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ["Figtree", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "84rem" },
      borderRadius: { card: "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgba(7,27,53,.05), 0 16px 36px -18px rgba(7,27,53,.22)",
        lift: "0 2px 4px rgba(7,27,53,.08), 0 30px 60px -20px rgba(7,27,53,.38)",
      },
    },
  },
  plugins: [],
};
