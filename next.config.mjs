import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'framer-motion': path.resolve(
        process.cwd(),
        'node_modules',
        'framer-motion',
        'dist',
        'es',
        'index.mjs',
      ),
    };
    return config;
  },
};

export default nextConfig;
