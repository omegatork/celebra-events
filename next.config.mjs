/** @type {import('next').NextConfig} */

// Private screens: never shown in search results.
const NOINDEX = ["/dashboard", "/login", "/registro", "/cuenta", "/admin/:path*", "/api/:path*"];

const nextConfig = {
  output: "standalone",
  images: {
    unoptimized: true
  },
  experimental: {
    // Keep the Postgres driver as a regular Node dependency (not bundled).
    serverComponentsExternalPackages: ["pg"]
  },
  async headers() {
    return NOINDEX.map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
    }));
  }
};

export default nextConfig;
