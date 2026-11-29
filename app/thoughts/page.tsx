import { promises as fs } from 'fs'
import Link from 'next/link'
import path from 'path'

import { alternates } from '@/app/_site'

export const metadata = {
  title: 'Thoughts',
  alternates: alternates('/thoughts'),
}

// In the future we can have a pagination here e.g. /1/*.mdx
const articlesDirectory = path.join(
  process.cwd(),
  'app',
  'thoughts',
  '_articles'
)

export default async function Page() {
  const articles = await fs.readdir(articlesDirectory)

  const items = []
  for (const article of articles) {
    if (!article.endsWith('.mdx')) continue
    const module = await import('./_articles/' + article)

    if (!module.metadata) throw new Error('Missing `metadata` in ' + article)
    if (module.metadata.draft) continue

    items.push({
      slug: article.replace(/\.mdx$/, ''),
      title: module.metadata.title,
      date: module.metadata.date || '-',
      sort: Number(module.metadata.date?.replaceAll('.', '') || 0),
      // Appendix articles are listed last, below a divider.
      appendix: Boolean(module.metadata.appendix),
    })
  }
  items.sort((a, b) => b.sort - a.sort)

  const articleItems = items.filter((item) => !item.appendix)
  const appendixItems = items.filter((item) => item.appendix)

  return (
    <div>
      <ArticleList items={articleItems} />
      {appendixItems.length ? (
        <>
          <hr className='my-7 border-0' />
          <ArticleList items={appendixItems} />
        </>
      ) : null}
    </div>
  )
}

function ArticleList({
  items,
}: {
  items: { slug: string; title: string; date: string }[]
}) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.slug} className='font-medium'>
          <Link
            href={`/thoughts/${item.slug}`}
            className='group flex gap-1 -mx-2 px-2 justify-between items-center focus-visible:outline focus-visible:outline-rurikon-400 focus-visible:rounded-xs focus-visible:outline-dotted focus-visible:text-rurikon-600'
            draggable={false}
          >
            <span className='block text-pretty text-rurikon-500 group-hover:text-rurikon-700 group-focus-visible:text-rurikon-700'>
              {item.title}
            </span>
            <span className='text-sm dot-leaders flex-1 text-rurikon-100 font-normal group-hover:text-rurikon-500 group-focus-visible:text-rurikon-500 transition-colors group-hover:transition-none leading-none' />
            <time className='block text-rurikon-200 tabular-nums font-normal tracking-tighter group-hover:text-rurikon-500 group-focus-visible:text-rurikon-500 transition-colors group-hover:transition-none self-start'>
              {item.date}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  )
}
