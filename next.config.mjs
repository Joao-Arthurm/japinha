/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Permite que o build termine mesmo se houver avisos/erros de lint
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Permite que o build termine mesmo se houver erros de tipo
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
