import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { join } from "node:path";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "public-directory-indexes",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url || "/", "http://localhost");
          if (!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\/?$/.test(url.pathname)) return next();
          if (!existsSync(join(server.config.publicDir, url.pathname, "index.html"))) return next();
          if (!url.pathname.endsWith("/")) {
            res.writeHead(308, { Location: url.pathname + "/" + url.search });
            res.end();
            return;
          }
          req.url = url.pathname + "index.html" + url.search;
          next();
        });
      },
    },
  ],
  server: {
    proxy: {
      "/api": { target: "http://localhost:3001", changeOrigin: true },
    },
  },
  build: {
    // three.js core alone is ~800 kB minified; expected for WebGL apps.
    chunkSizeWarningLimit: 850,
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (id.includes("node_modules/three/examples")) return "three-addons";
          if (id.includes("node_modules/three")) return "three";
          if (id.includes("node_modules/@react-three/drei")) return "drei";
          if (id.includes("node_modules/@react-three/fiber")) return "r3f";
        },
      },
    },
  },
});
