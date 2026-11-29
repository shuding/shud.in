import { getArticles, SITE, type Article } from '@/app/_site'

// RSS feed of the thoughts, generated at build time.
export const dynamic = 'force-static'

function escape(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export async function GET() {
  const items = (await getArticles()).filter((item) => item.date) as (Article & {
    date: Date
  })[]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Shu Ding</title>
    <link>${SITE}/thoughts</link>
    <description>Thoughts by Shu Ding.</description>
    <language>en</language>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${items[0]?.date.toUTCString() ?? new Date().toUTCString()}</lastBuildDate>
${items
  .map(
    (item) => `    <item>
      <title>${escape(item.title)}</title>
      <link>${SITE}/thoughts/${item.slug}</link>
      <guid>${SITE}/thoughts/${item.slug}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>${
        item.description
          ? `\n      <description>${escape(item.description)}</description>`
          : ''
      }
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
