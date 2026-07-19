import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // 相对路径，方便部署到 GitHub Pages 任意仓库名下
  base: "./",
  plugins: [react()],
  server: { port: 5173 },
});
