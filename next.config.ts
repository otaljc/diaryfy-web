/** biome-ignore-all lint/suspicious/useAwait: next.js */
/** biome-ignore-all lint/style/noMagicNumbers: silence */
import type { NextConfig } from "next";

const cspHeader = `
      default-src 'self' https://*.vercel-scripts.com www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net;
      script-src 'self' 'unsafe-eval' 'unsafe-inline' https://*.vercel-scripts.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com;
      style-src 'self' 'unsafe-inline';
      img-src 'self' data: https://picsum.photos https://*.picsum.photos www.googletagmanager.com https://www.google.com https://www.google.com.br https://googleads.g.doubleclick.net https://google.com;
      font-src 'self' data:;
      media-src 'self';
      connect-src 'self' https://www.googletagmanager.com https://www.google.com;
      frame-ancestors 'self';
      form-action 'self';
      base-uri 'self';
      object-src 'none';
      upgrade-insecure-requests;
    `
  .replace(/\s{2,}/g, " ")
  .trim();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        pathname: "/**",
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    dangerouslyAllowSVG: false,
    qualities: [75, 85, 100],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader,
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "no-referrer",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=(), fullscreen=(self), payment=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
