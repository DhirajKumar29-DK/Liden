import { MetadataRoute } from 'next';
import { blogsData } from '@/data/blogs';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://liden.in';

  const routes = [
    '',
    '/about',
    '/services',
    '/services/wedding-projects',
    '/blogs',
    ...blogsData.map((blog) => `/blogs/${blog.slug}`),
    '/contact',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
