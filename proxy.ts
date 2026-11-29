import { NextResponse, type NextRequest } from 'next/server'

// Markdown content negotiation for articles: a request for an article that
// prefers `text/markdown` is rewritten to its markdown version
// (app/md/[slug]), which sends `Vary: Accept`. The rewrite also gives the
// markdown its own cache entry. (Next.js sets `Vary` on HTML pages itself, so
// the HTML response can't list Accept.)
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split('/')[2]
  const accept = request.headers.get('accept') ?? ''

  if (slug && slug !== 'opengraph-image' && prefersMarkdown(accept)) {
    const response = NextResponse.rewrite(new URL(`/md/${slug}`, request.url))
    response.headers.set('Vary', 'Accept')
    return response
  }

  return NextResponse.next()
}

// True when text/markdown is listed and ranks at least as high as text/html.
function prefersMarkdown(accept: string) {
  const quality = (type: string) => {
    for (const part of accept.split(',')) {
      const [name, ...params] = part.trim().split(';')
      if (name.trim() !== type) continue
      const q = params.find((p) => p.trim().startsWith('q='))
      return q ? Number(q.trim().slice(2)) : 1
    }
    return -1
  }
  const markdown = quality('text/markdown')
  return markdown >= 0 && markdown >= quality('text/html')
}

export const config = {
  matcher: '/thoughts/:slug',
}
