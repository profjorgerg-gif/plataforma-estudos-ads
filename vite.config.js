import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "base" é o nome do repositório: o GitHub Pages publica em profjorgerg-gif.github.io/plataforma-estudos-ads/
export default defineConfig({
  plugins: [react()],
  base: "/plataforma-estudos-ads/",
});
