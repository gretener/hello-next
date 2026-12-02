/** @type {import("next").NextConfig} */
const nextConfig = {
  // Build the site as plain finished files that any web host can serve.
  output: "export",
  // Every page becomes a folder with an index.html (e.g. /projekte/index.html),
  // so addresses work on any web host without extra settings.
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
