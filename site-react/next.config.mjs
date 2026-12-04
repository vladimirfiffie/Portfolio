/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    resolveAlias: {
      "aceternity-ui": "./src/shims/aceternity-ui.jsx",
    },
  },
};

export default nextConfig;
