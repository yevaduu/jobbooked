/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Color values come from design tokens (src/styles/tokens.css -> tokens.json).
        // The rgb channels are duplicated here so Tailwind can generate the standard
        // `bg-primary/30`-style opacity modifiers, which cannot be derived from a
        // var()-based color at build time. Channel values mirror the hex tokens.
        bg: "rgb(7 11 18 / <alpha-value>)",          // #070B12
        "bg-2": "rgb(13 20 32 / <alpha-value>)",     // #0D1420
        ink: "rgb(247 249 252 / <alpha-value>)",     // #F7F9FC
        muted: "rgb(168 179 194 / <alpha-value>)",   // #A8B3C2
        primary: "rgb(40 184 255 / <alpha-value>)",  // #28B8FF
        accent: "rgb(87 216 255 / <alpha-value>)",   // #57D8FF
        amber: "rgb(255 184 77 / <alpha-value>)",    // #FFB84D
        success: "rgb(49 214 155 / <alpha-value>)",  // #31D69B
        danger: "rgb(255 91 101 / <alpha-value>)",   // #FF5B65
      },
      borderRadius: {
        sm: "var(--jb-radius-sm)",
        md: "var(--jb-radius-md)",
        lg: "var(--jb-radius-lg)",
        xl: "var(--jb-radius-xl)",
        pill: "var(--jb-radius-pill)",
      },
      boxShadow: {
        card: "var(--jb-shadow-sm)",
        lift: "var(--jb-shadow-md)",
        hero: "var(--jb-shadow-lg)",
      },
      fontFamily: {
        sans: ['"Inter"', '"Segoe UI"', "system-ui", "-apple-system", "sans-serif"],
      },
      screens: { xs: "380px" },
      // Extra steps so the project's opacity modifiers (e.g. /12, /25, /85) resolve
      // alongside Tailwind's default scale.
      opacity: { 12: "0.12", 85: "0.85" },
      transitionDuration: { fast: "160ms", base: "200ms", slow: "260ms" },
    },
  },
  plugins: [],
};
