import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F2EDE4",
        beige: "#EAE3D7",
        ink: "#111111",
        stone: "#8C8070",
        terracotta: "#D4500A",
        peach: "#F6DFD2",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        ui: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      borderRadius: {
        card: "24px",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(17, 17, 17, 0.08)",
        "card-hover": "0 20px 40px -15px rgba(17, 17, 17, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
