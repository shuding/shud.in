import type { MetadataRoute } from 'next'

import { getArticles, SITE } from './_site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles()
  const latest = articles[0]?.date

  return [
    { url: SITE, lastModified: latest },
    { url: `${SITE}/thoughts`, lastModified: latest },
    { url: `${SITE}/projects` },
    { url: `${SITE}/guestbook` },
    ...articles.map((article) => ({
      url: `${SITE}/thoughts/${article.slug}`,
      lastModified: article.date,
    })),
  ]
}
