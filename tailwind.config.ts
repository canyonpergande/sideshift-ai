import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(205 35% 98%)",
        foreground: "hsl(222 33% 11%)",
        brand: {
          DEFAULT: "hsl(214 95% 56%)",
          soft: "hsl(207 84% 94%)",
          ink: "hsl(223 35% 16%)",
          accent: "hsl(17 98% 55%)"
        },
        muted: "hsl(210 35% 96%)",
        border: "hsl(215 30% 88%)",
        success: "hsl(148 54% 43%)",
        warning: "hsl(19 93% 57%)",
        danger: "hsl(0 82% 57%)"
      },
      boxShadow: {
        card: "0 10px 30px rgba(32, 57, 90, 0.08)",
        soft: "0 6px 18px rgba(19, 42, 71, 0.08)"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at 10% 15%, #ecf4ff 0%, transparent 35%), radial-gradient(circle at 88% 0%, #e8f8f2 0%, transparent 36%), linear-gradient(180deg, #f7fbff 0%, #ffffff 72%)"
      }
    }
  },
  plugins: []
};

export default config;
