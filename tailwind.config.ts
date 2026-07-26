import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        dark: {
          DEFAULT: "hsl(var(--dark))",
          foreground: "hsl(var(--dark-foreground))",
          surface: "hsl(var(--dark-surface))",
        },
        grey: {
          DEFAULT: "hsl(var(--grey))",
          foreground: "hsl(var(--grey-foreground))",
        },
        placeholder: "hsl(var(--placeholder))",
      },
      fontFamily: {
        /* Latin glyphs resolve from Space Grotesk; Hebrew falls through to
           Assistant, so a single stack serves both languages. */
        sans: ["'Space Grotesk'", "'Assistant'", "ui-sans-serif", "system-ui", "sans-serif"],
        /* Headings + nav. Hebrew resolves to Tel Aviv Modernist, which is
           limited to the Hebrew unicode-range in index.css. */
        heading: [
          "'Space Grotesk'",
          "'Tel Aviv'",
          "'Assistant'",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        /* Figma type ramp — desktop values */
        h1: ["60px", { lineHeight: "1.1", fontWeight: "500" }],
        h2: ["40px", { lineHeight: "1.15", fontWeight: "500" }],
        h3: ["30px", { lineHeight: "1.15", fontWeight: "500" }],
        h4: ["20px", { lineHeight: "1.4", fontWeight: "500" }],
        body: ["18px", { lineHeight: "1.4" }],
        "body-lg": ["20px", { lineHeight: "28px" }],
      },
      borderRadius: {
        card: "var(--radius-card)",
        button: "var(--radius-button)",
        label: "var(--radius-label)",
      },
      boxShadow: {
        /* 0px 5px 0px 0px #191A23 */
        card: "0px 5px 0px 0px hsl(var(--dark))",
      },
      maxWidth: {
        content: "1240px",
      },
      transitionTimingFunction: {
        /* The house easing: fast out, long gentle settle. */
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
        springy: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        /* Slow orbit for the hero's concentric rings. */
        orbit: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        /* Gentle vertical drift for decorative dots and illustrations. */
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "float-sm": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        /* Slow breathing rotation for the CTA / contact starbursts. */
        sway: {
          "0%, 100%": { transform: "rotate(-3deg) scale(1)" },
          "50%": { transform: "rotate(3deg) scale(1.03)" },
        },
        /* Light sweep across a button on hover. */
        shine: {
          from: { transform: "translateX(-120%) skewX(-20deg)" },
          to: { transform: "translateX(320%) skewX(-20deg)" },
        },
        "marquee-x": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.6s ease-out both",
        orbit: "orbit 40s linear infinite",
        "orbit-reverse": "orbit 55s linear infinite reverse",
        float: "float 6s ease-in-out infinite",
        "float-sm": "float-sm 4.5s ease-in-out infinite",
        sway: "sway 9s ease-in-out infinite",
        shine: "shine 0.9s ease-out",
        marquee: "marquee-x 32s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
