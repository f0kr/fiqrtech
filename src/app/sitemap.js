// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap() {
  return [
    {
      url: 'https://fiqrtech.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}