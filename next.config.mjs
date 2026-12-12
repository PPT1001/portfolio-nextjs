/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: deployable to Cloudflare Pages without a Next runtime.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
