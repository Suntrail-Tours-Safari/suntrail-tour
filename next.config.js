/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/contact.html",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/demande-devis.html",
        destination: "/demande-devis",
        permanent: true,
      },
      {
        source: "/circuit/circuits-guid\u00e9s",
        destination: "/circuits/circuits-guid\u00e9s",
        permanent: true,
      },
      {
        source: "/circuit/circuits-guides",
        destination: "/circuits/circuits-guid\u00e9s",
        permanent: true,
      },
      {
        source: "/circuits/circuits-guides",
        destination: "/circuits/circuits-guid\u00e9s",
        permanent: true,
      },
      {
        source: "/circuits/ciruits-guid\u00e9s",
        destination: "/circuits/circuits-guid\u00e9s",
        permanent: true,
      },
      {
        source: "/circuits/ciruits-guides",
        destination: "/circuits/circuits-guid\u00e9s",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;