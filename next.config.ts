import type { NextConfig } from "next";

// Baseline security headers for every response. There is no full Content-Security-Policy:
// the Turnstile widget and Next.js inline bootstrap scripts would need nonces, which would
// force every page to render dynamically instead of being served as static HTML.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

// Keep preview URLs out of search while allowing crawlers to read the directive.
const previewHeaders =
  process.env.VERCEL_ENV === "preview" ? [{ key: "X-Robots-Tag", value: "noindex" }] : [];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: [...securityHeaders, ...previewHeaders] }];
  },
};

export default nextConfig;
