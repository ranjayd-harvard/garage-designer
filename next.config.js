/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Fix for Three.js in Next.js
    config.externals.push({
      'utf-8-validate': 'commonjs utf-8-validate',
      'bufferutil': 'commonjs bufferutil',
    })
    return config
  },
}

module.exports = nextConfig
