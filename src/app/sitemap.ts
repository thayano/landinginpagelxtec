import type { MetadataRoute } from 'next'
import { produtos } from './(unauth)/(pages)/produtos/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://lxtec.com.br';

  const productUrls = produtos.map((produto) => {
    return {
      url: `${baseUrl}/produtos/${produto.id}`,
      lastModified: new Date(),
    };
  });

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    ...productUrls,
  ];
}