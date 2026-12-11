import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Simple static SPA. Build -> dist, deployed to Cloudflare Workers static assets.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8787",
        changeOrigin: true,
        configure(proxy) {
          proxy.on("error", (error, req, res) => {
            if (req.url === "/api/federal-lawmakers" && "code" in error && error.code === "ECONNREFUSED" && "writeHead" in res) {
              res.writeHead(503, { "content-type": "application/json" }).end('{"error":"worker_not_running"}');
            }
          });
        },
      },
    },
  },
});
