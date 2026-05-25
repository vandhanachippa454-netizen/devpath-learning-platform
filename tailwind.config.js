/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef2ff",
          100: "#e0e7ff",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          900: "#1e1b4b",
        },
        surface: {
          900: "#0a0a0f",
          800: "#0f0f1a",
          700: "#13131f",
          600: "#1a1a2e",
          500: "#22223b",
          400: "#2d2d4a",
          300: "#3a3a5c",
        },
        accent: {
          cyan:   "#06b6d4",
          purple: "#a855f7",
          pink:   "#ec4899",
          green:  "#10b981",
          amber:  "#f59e0b",
          red:    "#ef4444",
        },
      },
      backgroundImage: {
        "gradient-radial":   "radial-gradient(var(--tw-gradient-stops))",
        "gradient-mesh":     "linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 50%, #13131f 100%)",
        "gradient-brand":    "linear-gradient(135deg, #6366f1, #a855f7)",
        "gradient-cyan":     "linear-gradient(135deg, #06b6d4, #6366f1)",
        "gradient-warm":     "linear-gradient(135deg, #f59e0b, #ec4899)",
      },
      animation: {
        "float":        "float 6s ease-in-out infinite",
        "pulse-slow":   "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        "shimmer":      "shimmer 2s linear infinite",
        "slide-in-left":"slideInLeft 0.4s ease-out",
        "fade-up":      "fadeUp 0.5s ease-out",
        "glow":         "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float:        { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        shimmer:      { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        slideInLeft:  { from: { opacity: 0, transform: "translateX(-20px)" }, to: { opacity: 1, transform: "translateX(0)" } },
        fadeUp:       { from: { opacity: 0, transform: "translateY(16px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        glow:         { from: { boxShadow: "0 0 10px #6366f140" }, to: { boxShadow: "0 0 30px #6366f180, 0 0 60px #a855f740" } },
      },
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
};
