
import type { NextConfig } from "next";

// ========================================
// HTTP SECURITY HEADERS
// ========================================

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      "payment=()",
      "usb=()",
    ].join(", "),
  },
  {
    key: "Content-Security-Policy",
    value: [
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

// ========================================
// NEXT.JS CONFIGURATION
// ========================================

const nextConfig: NextConfig = {
  // Remove framework identification.
  poweredByHeader: false,

  // Preserve existing experimental features.
  experimental: {
    agentFeedback: true,
  },

  // Performance optimization.
  cacheComponents: true,

  partialPrefetching: true,

  // Tailwind CSS and Turbopack configuration.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Apply security headers to all routes.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
