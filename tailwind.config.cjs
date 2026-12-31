/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#050810",
        surface: {
          DEFAULT: "#0B1120",
          elevated: "#0F172A",
          hover: "#131D33"
        }
      },
      fontFamily: {
        display: [
          '"Plus Jakarta Sans"',
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif"
        ],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif"
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace"
        ]
      },
      boxShadow: {
        card: "inset 0 1px 0 0 rgba(255, 255, 255, 0.05), 0 10px 30px -15px rgba(2, 6, 23, 0.7)",
        "card-hover":
          "inset 0 1px 0 0 rgba(56, 189, 248, 0.14), 0 20px 45px -20px rgba(2, 6, 23, 0.85)"
      }
    }
  },
  plugins: []
};
