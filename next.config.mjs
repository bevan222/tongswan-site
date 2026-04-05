/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/tongswan-site',
  assetPrefix: '/tongswan-site/',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
