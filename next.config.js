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
        source: "/circuit/circuits-guidés",
        destination: "/circuits/circuits-guidés",
        permanent: true,
      },
      {
        source: "/circuit/circuits-guides",
        destination: "/circuits/circuits-guidés",
        permanent: true,
      },
      {
        source: "/circuits/circuits-guides",
        destination: "/circuits/circuits-guidés",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;

