import createNextIntlPlugin from "next-intl/plugin";
import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/contact.html", destination: "/contact", permanent: true },
      {
        source: "/demande-devis.html",
        destination: "/demande-devis",
        permanent: true,
      },
      {
        source: "/circuit/circuits-guid\u00e9s",
        destination: "/circuits",
        permanent: true,
      },
      {
        source: "/circuit/circuits-guides",
        destination: "/circuits",
        permanent: true,
      },
      {
        source: "/circuits/circuits-guid\u00e9s",
        destination: "/circuits",
        permanent: true,
      },
      {
        source: "/circuits/ciruits-guid\u00e9s",
        destination: "/circuits",
        permanent: true,
      },
      {
        source: "/circuits/ciruits-guides",
        destination: "/circuits",
        permanent: true,
      },
      // These category pages never existed; send old links to the tours list.
      {
        source: "/circuits/:legacy(circuits-guides|circuits-en-autotour)",
        destination: "/circuits",
        permanent: false,
      },
      // Rwanda was replaced by Uganda; keep old links alive.
      {
        source: "/:locale(fr|en)/destination/rwanda",
        destination: "/:locale/destination",
        permanent: false,
      },
      {
        source: "/destination/rwanda",
        destination: "/destination",
        permanent: false,
      },
      {
        source: "/:locale(fr|en)/admin/:path*",
        destination: "/admin/:path*",
        permanent: false,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
const sentryConfig = {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "suntrail-tours-safari",
  project: "javascript-nextjs",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
};

export default withSentryConfig(withNextIntl(nextConfig), sentryConfig);
