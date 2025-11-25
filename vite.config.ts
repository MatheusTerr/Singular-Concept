import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Define base para GitHub Pages (repo Singular-Concept).
  base: "/Singular-Concept/",
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});
