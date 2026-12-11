import type { Config } from "tailwindcss";

const v = (name: string) => `var(--${name})`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      colors: {
        bg: v("bg"),
        surface: v("surface"),
        card: v("card"),
        line: v("line"),
        ink: v("ink"),
        "brand-gray": v("brand-gray"),
        muted: v("muted"),
        dark: v("dark"),
        "dark-2": v("dark-2"),
        "on-dark": v("on-dark"),
        "on-dark-muted": v("on-dark-muted"),
        amber: {
          DEFAULT: v("amber"),
          hover: v("amber-hover"),
          soft: v("amber-soft"),
        },
        "on-amber": v("on-amber"),
        error: v("error"),
        "glass-dark": v("glass-dark"),
        "glass-line": v("glass-line"),
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: v("radius-sm"),
        md: v("radius-md"),
        lg: v("radius-lg"),
        pill: v("radius-pill"),
      },
      boxShadow: {
        card: v("shadow-card"),
        float: v("shadow-float"),
      },
      spacing: {
        "sp-1": v("space-1"),
        "sp-2": v("space-2"),
        "sp-3": v("space-3"),
        "sp-4": v("space-4"),
        "sp-5": v("space-5"),
        "sp-6": v("space-6"),
        "sp-7": v("space-7"),
        "sp-8": v("space-8"),
        "sp-9": v("space-9"),
        "sp-10": v("space-10"),
      },
      maxWidth: {
        container: "1240px",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(.2,.7,.2,1)",
      },
    },
  },
  plugins: [],
};

export default config;
