import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// base matches the GitHub Pages project URL
// https://salahmip.github.io/marketinginpixels/
// Change to "/" when deploying to the custom domain marketinginpixels.com.
export default defineConfig({
  base: "/marketinginpixels/",
  plugins: [react(), tailwindcss()],
  build: { modulePreload: false },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
})
