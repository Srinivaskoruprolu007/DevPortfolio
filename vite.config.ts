import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

function dynamicSitemapLastmod(): Plugin {
  return {
    name: "dynamic-sitemap-lastmod",
    closeBundle() {
      const sitemapPath = path.resolve(__dirname, "dist/sitemap.xml");
      if (!fs.existsSync(sitemapPath)) return;

      const today = new Date().toISOString().slice(0, 10);
      const xml = fs.readFileSync(sitemapPath, "utf8");
      const updated = xml.replace(
        /<lastmod>[^<]*<\/lastmod>/g,
        `<lastmod>${today}</lastmod>`
      );
      fs.writeFileSync(sitemapPath, updated, "utf8");
    },
  };
}

export default defineConfig({
  plugins: [react(), dynamicSitemapLastmod()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
  build: {
    // Enable source maps for production debugging
    sourcemap: true,
    // Optimize chunks
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          ui: [
            "@radix-ui/react-dialog",
            "@radix-ui/react-icons",
            "@radix-ui/react-label",
            "@radix-ui/react-slot",
            "@radix-ui/react-toast",
          ],
          animations: ["framer-motion"],
          utils: ["clsx", "tailwind-merge"],
        },
      },
    },
  },
});
