/** @type {import('next').NextConfig} */
const nextConfig = {async redirects() {
    return [
      {
        source: "/centech-robotissage",
        destination: "https://sites.google.com/entrelac-ia.ca/centech-robotissage/full-page-embed",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;