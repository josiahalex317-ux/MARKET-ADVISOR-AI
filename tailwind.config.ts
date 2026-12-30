import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#0b1020", panel: "#111a2e", line: "#23304a", mint: "#7ce8c2" } } },
  plugins: []
};
export default config;