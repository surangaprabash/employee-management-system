const backendUrl = process.env.BACKEND_URL || "http://localhost:4000";

const nextConfig = {
  // Forward /api requests to Express, so the login cookie stays on the same site
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }];
  },
};

export default nextConfig;