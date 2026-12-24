import type { NextConfig } from "next";

// Vercel gives the project's vercel.app address here, and the custom domain once it is added
// (redeploy after adding it). This keeps share and copy links working in both stages.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "mysd.zenwebx.com";

const nextConfig: NextConfig = {
  env: { SITE_URL: `https://${host}` },
  poweredByHeader: false,
  images: { formats: ["image/webp"] },
};

export default nextConfig;
