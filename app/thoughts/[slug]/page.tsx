import cn from 'clsx'

import { alternates, AUTHOR, parseDate, SITE } from '@/app/_site'

import { getArticleParams } from './params'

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

  return (
    <div
      className={cn(metadata.chinese && 'text-justify font-zh')}
      lang={metadata.chinese ? 'zh-Hans' : 'en'}
    >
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
