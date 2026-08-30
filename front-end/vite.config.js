import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Listen on all local IP addresses (0.0.0.0) so mobile phones on the same Wi-Fi can connect
    port: 5173,
    proxy: {
      // Frontend calls /api/* → Django at http://127.0.0.1:8000/api/*
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
