import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#112f2b", forest: "#0e4b40", deep: "#092f2b", mint: "#dcece3", orange: "#f08b4d", cream: "#f6f7f2" } } },
  plugins: [],
};
export default config;
