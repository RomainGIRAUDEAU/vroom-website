/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Déploiement Cloud Run : serveur Node autonome conteneurisable
  output: "standalone",
  poweredByHeader: false,
  // Ancienne arborescence -> nouvelle (kit designer, déc. 2026)
  async redirects() {
    return [
      { source: "/pro", destination: "/professionnels", permanent: true },
      { source: "/a-propos", destination: "/mission", permanent: true },
      { source: "/entreprises", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
