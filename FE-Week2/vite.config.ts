import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./", // quan trọng khi deploy
  build: {
    outDir: "dist", // <--- đây là output Vercel cần
  },
});
