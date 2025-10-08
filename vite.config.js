import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist", // Dossier que Render va publier
  },
  server: {
    port: 3000, // Port pour le dev local
  },
  preview: {
    port: 3000,
  },
  // Permet à React Router de gérer les routes sur Render
  base: "/",
});