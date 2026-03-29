/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f5f7f6",
        foreground: "#17312d",
        border: "#d9e4e2",
        panel: "#fcfdfc",
        muted: "#eaf0ef",
        ink: "#476360",
        brand: {
          50: "#eef7f5",
          100: "#d7ebe6",
          200: "#badad3",
          300: "#96c5bc",
          400: "#73afa4",
          500: "#4d8f85",
          600: "#3a7068",
          700: "#2d5751",
          800: "#214440",
          900: "#17312d"
        },
        risk: {
          safe: "#8abf9d",
          caution: "#d7b36f",
          high: "#cc8374",
          severe: "#a95f5a"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(33, 68, 64, 0.08)",
        card: "0 18px 48px rgba(23, 49, 45, 0.09)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top left, rgba(150, 197, 188, 0.28), transparent 38%), radial-gradient(circle at top right, rgba(215, 235, 230, 0.8), transparent 36%), linear-gradient(180deg, #f8fbfa 0%, #f2f6f5 100%)"
      },
      fontFamily: {
        sans: [
          "\"Pretendard Variable\"",
          "Pretendard",
          "\"Noto Sans KR\"",
          "system-ui",
          "sans-serif"
        ]
      }
    }
  },
  plugins: [],
};
