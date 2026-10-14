import createNextIntlPlugin from "next-intl/plugin";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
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
        destination: "/circuits/circuits-guides",
        permanent: true,
      },
      {
        source: "/circuit/circuits-guides",
        destination: "/circuits/circuits-guides",
        permanent: true,
      },
      {
        source: "/circuits/circuits-guid\u00e9s",
        destination: "/circuits/circuits-guides",
        permanent: true,
      },
      {
        source: "/circuits/ciruits-guid\u00e9s",
        destination: "/circuits/circuits-guides",
        permanent: true,
      },
      {
        source: "/circuits/ciruits-guides",
        destination: "/circuits/circuits-guides",
        permanent: true,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
