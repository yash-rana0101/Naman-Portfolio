/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#78B9B5",
        accent: "#0F828C",
        dark: {
          100: "#2a2a2a",
          200: "#1f1f1f",
          300: "#1a1a1a",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #78B9B5 0%, #0F828C 100%)",
        "gradient-accent": "linear-gradient(135deg, #0F828C 0%, #78B9B5 100%)",
        "gradient-glass": "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
      },
      boxShadow: {
        "glass": "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
        "neumorphic": "20px 20px 60px #161616, -20px -20px 60px #242424",
        "neumorphic-inset": "inset 20px 20px 60px #161616, inset -20px -20px 60px #242424",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
}
