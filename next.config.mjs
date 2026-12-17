import path from "node:path";
import { fileURLToPath } from "node:url";

// Pin the project root to this folder, so a lockfile in a parent folder (for example in your home
// folder) doesn't make Next.js guess a different workspace root.
const root = path.dirname(fileURLToPath(import.meta.url));
const isStaticExport = process.env.STATIC_EXPORT === "1";

/** @type {import("next").NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["127.0.0.1", "*.vercel.run", "*.p3.mlaiworld.com"],
  images: { unoptimized: true },
  turbopack: { root },
  outputFileTracingRoot: root,
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
};

export default nextConfig;
