/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals.push({
      "node:buffer": "commonjs node:buffer",
    });
    return config;
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
