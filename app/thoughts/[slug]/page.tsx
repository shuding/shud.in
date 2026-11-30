import cn from 'clsx'
import { existsSync } from 'fs'
import path from 'path'
import { preload } from 'react-dom'

import { alternates, AUTHOR, parseDate, SITE } from '@/app/_site'

import { getArticleParams } from './params'

// Chinese posts each have their own subsets, made by `scripts/subset-zh.py`:
// the Chinese serif with the post's characters, and its bold with the
// headings' and bold text's. Without them the post uses the system font.
const CHINESE_FACES = [
  { face: 'regular', family: 'ShudSerifSC', weight: 400 },
  { face: 'bold', family: 'ShudSerifSC', weight: 700 },
]

function chineseFontFaces(slug: string) {
  const file = (face: string) => `/fonts/zh/${slug}-${face}.woff2`
  const exists = (face: string) =>
    existsSync(path.join(process.cwd(), 'public', file(face)))
  if (!exists('regular')) return null

  preload(file('regular'), {
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  })
  return CHINESE_FACES.filter(({ face }) => exists(face))
    .map(
      ({ face, family, weight }) => `@font-face {
  font-family: ${family};
  src: url(${file(face)}) format('woff2');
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
      className={cn(metadata.chinese && 'font-zh')}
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
