import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Requests to /api are forwarded to the backend api program,
      // which runs on http://localhost:3000 (see the /api folder).
      "/api": "http://localhost:3000",
    },
  },
});
