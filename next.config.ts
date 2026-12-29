import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A static site in out/, for plain file hosting (FTP upload). No Node server.
  output: "export",
  // Each page becomes folder/index.html, which every web server serves.
  trailingSlash: true,
  // There is no image server on a static host; scripts/build-images.mjs
  // writes the sizes the page needs into public/ instead.
  images: { unoptimized: true },
};

export default nextConfig;
