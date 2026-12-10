const appHost = (() => {
  try {
    return process.env.APP_URL ? new URL(process.env.APP_URL).hostname : null;
  } catch {
    return null;
  }
})();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  allowedDevOrigins: [
    'localhost',
    '127.0.0.1',
    '**.run.app',
    '**.asia-southeast1.run.app',
    '**.google.com',
    '**.googleusercontent.com',
    ...(appHost ? [appHost] : []),
  ],
};

export default nextConfig;
