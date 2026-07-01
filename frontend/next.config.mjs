import withPWA from "next-pwa";

const nextConfig = withPWA({
  dest: "public",
  disable: false,
  register: true,
  skipWaiting: true,
  runtimeCaching: [],

  // Add async rewrites for API proxy
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8081/:path*", // Proxy to Backend
      },
    ];
  },
});

export default {
  ...nextConfig,
  reactStrictMode: false,
  // Add any other Next.js config options here
};
