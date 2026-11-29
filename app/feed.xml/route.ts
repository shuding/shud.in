import { promises as fs } from 'fs'
import path from 'path'

// RSS feed of the thoughts, generated at build time.
export const dynamic = 'force-static'

const SITE = 'https://shud.in'

function escape(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// Article dates are written as YYYY.MM.DD.
function toDate(date: string) {
  const [year, month, day] = date.split('.').map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}

export async function GET() {
  const dir = path.join(process.cwd(), 'app', 'thoughts', '_articles')
  const items: { slug: string; title: string; description?: string; date: Date }[] = []

  for (const file of await fs.readdir(dir)) {
    if (!file.endsWith('.mdx')) continue
    const { metadata } = await import(`../thoughts/_articles/${file}`)
    if (metadata.draft || !metadata.date) continue
    items.push({
      slug: file.replace(/\.mdx$/, ''),
      title: metadata.title,
      description: metadata.description,
      date: toDate(metadata.date),
    })
  }
  items.sort((a, b) => b.date.getTime() - a.date.getTime())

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
