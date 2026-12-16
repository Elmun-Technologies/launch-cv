import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Build identity for /api/site-status, so a daily check can tell whether the
  // live site runs the latest commit (Coolify passes SOURCE_COMMIT as a build arg).
  env: {
    BUILD_TIME: new Date().toISOString(),
    BUILD_COMMIT: (process.env.SOURCE_COMMIT ?? "").slice(0, 12),
  },
  serverExternalPackages: ["@react-pdf/renderer", "pdf-parse"],
  // Fonts read from disk by the PDF renderer (see src/lib/pdf/resume-pdf.tsx).
  outputFileTracingIncludes: {
    "/api/resumes/*/pdf": ["./src/lib/pdf/fonts/**"],
  },
  async headers() {
    // Baseline hardening headers only — no Content-Security-Policy yet.
    // This app loads GA4, PostHog and Mixpanel from admin-configurable hosts
    // (see src/lib/integrations.ts), so a safe CSP needs a tested, Report-Only
    // rollout (see docs/SECURITY.md) rather than a blind enforce here, which
    // could silently break analytics or the Google OAuth / Polar checkout flows.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  async redirects() {
    // Billing-period tokens (e.g. "$9/month") that crawlers occasionally
    // mis-extract as relative URLs should land on the pricing page, not a 404.
    // Explicit 301 (statusCode) — Next's `permanent: true` emits a 308.
    return [
      { source: "/month", destination: "/pricing", statusCode: 301 },
      { source: "/monthly", destination: "/pricing", statusCode: 301 },
      { source: "/year", destination: "/pricing", statusCode: 301 },
      { source: "/yearly", destination: "/pricing", statusCode: 301 },
      { source: "/annual", destination: "/pricing", statusCode: 301 },
      // The feature page and the free tool targeted the same queries; one page ranks better than two.
      { source: "/features/ats-score", destination: "/free-ats-check", statusCode: 301 },
      // 2026-11-12: four pages competed for "ATS score". The explainer merged into the
      // pillar guide; the how-to-check post merged into the checker itself.
      { source: "/blog/what-is-an-ats-score", destination: "/what-is-a-good-ats-score", statusCode: 301 },
      { source: "/blog/how-to-check-ats-score-of-resume", destination: "/free-ats-check", statusCode: 301 },
      // Moved to a guide with copyable templates (2026-11-29).
      { source: "/blog/thank-you-email-after-interview", destination: "/thank-you-email-after-interview", statusCode: 301 },
      // Role pages now live under /resume-examples (one page per intent).
      { source: "/use-cases", destination: "/resume-examples", statusCode: 301 },
      { source: "/use-cases/software-engineers", destination: "/resume-examples/software-engineer", statusCode: 301 },
      { source: "/use-cases/product-managers", destination: "/resume-examples/product-manager", statusCode: 301 },
      { source: "/use-cases/designers", destination: "/resume-examples/ux-designer", statusCode: 301 },
      // Removed on 2026-07-01; it was public before that and can still be in Google's index.
      { source: "/investors", destination: "/about", statusCode: 301 },
      { source: "/dashboard/settings/notifications", destination: "/dashboard/settings", statusCode: 301 },
      { source: "/dashboard/settings/overview", destination: "/dashboard", statusCode: 301 },
      { source: "/dashboard/applications", destination: "/dashboard/job-tracker", statusCode: 301 },
    ];
  },
};

export default nextConfig;
