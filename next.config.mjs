/** @type {import('next').NextConfig} */
const nextConfig = {async redirects() {
    return [
      {
        source: "/centech-robotissage",
        destination: "https://sites.google.com/COLLEZ-VOTRE-LIEN-ICI",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;