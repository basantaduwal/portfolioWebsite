export default function robots() {
  const baseUrl =
    process.env.APP_URL || 'https://basantaduwal.vercel.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
