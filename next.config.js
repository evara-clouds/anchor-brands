/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  // Allow cross-origin requests from your network IP
  allowedDevOrigins: ['192.168.0.102', 'localhost', '127.0.0.1'],
  
  turbopack: {
    root: path.join(__dirname),
    resolveAlias: {
      '@': path.join(__dirname),
      '@/lib': path.join(__dirname, 'lib'),
    },
  },
  
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.join(__dirname),
      '@/lib': path.join(__dirname, 'lib'),
    };
    return config;
  },
};

module.exports = nextConfig;
