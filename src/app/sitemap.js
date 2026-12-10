import { PROJECTS } from '../data/portfolioData';

export default function sitemap() {
  const baseUrl =
    process.env.APP_URL || 'https://basantaduwal.vercel.app';

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projectRoutes,
  ];
}
