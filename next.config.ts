Update my portfolio for static GitHub Pages deployment and push to main:

1. Replace next.config.ts with:
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Portfolio",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: projectRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

2. Create `.github/workflows/deploy.yml` to build the Next.js static export (`./out`) on push to `main` and deploy it using `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4`.
3. Run `npm run build` to verify the `out/` folder generates cleanly, then commit and push to `origin main`.
