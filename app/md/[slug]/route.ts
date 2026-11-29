import { getArticleMarkdown } from '@/app/_site'
import { getArticleParams } from '@/app/thoughts/[slug]/params'

// Markdown versions of articles, for agents and LLMs. Served at
// /thoughts/<slug>.md (a rewrite in next.config.ts), and for article URLs
// requested with `Accept: text/markdown` (see proxy.ts).
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return getArticleParams()
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const markdown = await getArticleMarkdown((await params).slug)
  if (!markdown) return new Response('Not found\n', { status: 404 })
  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
    },
  })
}
