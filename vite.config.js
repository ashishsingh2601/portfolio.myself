import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Production builds are served from GitHub Pages at /portfolio.myself/.
export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/portfolio.myself/" : "/",
  plugins: [react()],
  test: {
    environment: "node",
  },
}));
