import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages publishes this project under the repository path.
export default defineConfig({
  base: "/kho-tieng-anh-co-Thuy/",
  plugins: [react()],
  server: {
    host: "0.0.0.0"
  }
});
