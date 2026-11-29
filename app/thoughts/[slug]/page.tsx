import cn from 'clsx'
import { existsSync } from 'fs'
import path from 'path'
import { preload } from 'react-dom'

import { alternates, AUTHOR, parseDate, SITE } from '@/app/_site'

import { getArticleParams } from './params'

// Chinese posts each have their own subsets of the Chinese serif, made by
// `scripts/subset-zh.py`: the regular weight with the post's characters, the
// semibold with its headings'. Without them the post uses the system font.
function chineseFontFaces(slug: string) {
  const file = (weight: number) => `/fonts/zh/${slug}-${weight}.woff2`
  const exists = (weight: number) =>
    existsSync(path.join(process.cwd(), 'public', file(weight)))
  if (!exists(400)) return null

  preload(file(400), { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  return [400, 600]
    .filter(exists)
    .map(
      (weight) => `@font-face {
  font-family: ShudSerifSC;
  src: url(${file(weight)}) format('woff2');
  font-weight: ${weight};
  font-display: swap;
}`,
    )
    .join('\n')
}

// Every article is prerendered; anything else is a 404, so posts never render
// at request time.
export const dynamicParams = false

export default async function Page(props: {
  params: Promise<{
    slug: string
  }>
}) {
  const params = await props.params
  const { default: MDXContent, metadata } = await import(
    '../_articles/' + `${params.slug}.mdx`
  )

  const fontFaces = metadata.chinese ? chineseFontFaces(params.slug) : null

  return (
    <div
      // Justified only where lines are long enough to avoid rivers.
      className={cn(metadata.chinese && 'sm:text-justify font-zh')}
      lang={metadata.chinese ? 'zh-Hans' : 'en'}
    >
      {fontFaces ? <style>{fontFaces}</style> : null}
      <MDXContent />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: metadata.title,
            description: metadata.description,
            url: `${SITE}/thoughts/${params.slug}`,
            ...(metadata.date
              ? { datePublished: parseDate(metadata.date).toISOString() }
              : {}),
            inLanguage: metadata.chinese ? 'zh-Hans' : 'en',
            image: `${SITE}/thoughts/${params.slug}/opengraph-image`,
            author: { '@type': 'Person', ...AUTHOR },
          }),
        }}
      />
    </div>
  )
}

export function generateStaticParams() {
  return getArticleParams()
}

export async function generateMetadata(props: {
  params: Promise<{
    slug: string
  }>
}) {
  const params = await props.params
  const metadata = (await import('../_articles/' + `${params.slug}.mdx`))
    .metadata

  return {
    title: metadata.title,
    description: metadata.description,
    alternates: alternates(`/thoughts/${params.slug}`),
    openGraph: {
      type: 'article',
      title: metadata.title,
      description: metadata.description,
      url: `/thoughts/${params.slug}`,
      ...(metadata.date
        ? { publishedTime: parseDate(metadata.date).toISOString() }
        : {}),
      authors: [AUTHOR.name],
      ...(metadata.image ? { images: [metadata.image] } : {}),
    },
  }
}
