import type { MetadataRoute } from 'next'

import { SITE } from './_site'

// Everyone, including AI crawlers, is welcome to read the site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/guestbook/manage' }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  }
}
