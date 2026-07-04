/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,html}"],
  theme: {
    extend: {
      colors: {
        base: "#0E1110",
        surface: "#1A1F1D",
        "surface-raised": "#222823",
        bone: "#F5F1E8",
        sage: "#8A9A8E",
        clay: "#C97B4A",
        "clay-dark": "#A8623A",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};
