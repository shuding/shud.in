import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'

import cn from 'clsx'
import { existsSync, readFileSync } from 'fs'
import localFont from 'next/font/local'
import path from 'path'
import 'katex/dist/katex.min.css'

import Navbar from '@/components/navbar'
import { PageTransition } from '@/components/page-transition'
import { Water } from '@/components/underwater'
import { AUTHOR, SITE } from './_site'
import './globals.css'

// Fonts are subset by `scripts/subset-fonts.py` (run manually) into a core
// layer (ASCII + common punctuation, preloaded) and an extended layer that the
// browser only downloads when a page uses one of its characters. The
// `unicode-range` values below are printed by that script.
//
// `adjustFontFallback: false` is required: a generated fallback face between
// the core and extended families would draw extended characters instead of
// the real font. Text stays invisible until the font arrives (`block`).

const sansCore = localFont({
  src: './_fonts/subset/inter-core.woff2',
  preload: true,
  display: 'block',
  adjustFontFallback: false,
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0020-007E, U+00A0, U+2010, U+2013-2014, U+2018-2019, U+201C-201D, U+2026',
    },
  ],
})

const sansExt = localFont({
  src: './_fonts/subset/inter-ext.woff2',
  preload: false,
  display: 'block',
  adjustFontFallback: false,
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+00A1-00AC, U+00AE-0148, U+014A-017F, U+03BB, U+03C0, U+03C3, U+2192',
    },
  ],
})

// The open-source serif. It's the fallback for PP Kyoto (below), so it isn't
// preloaded: with Kyoto, most pages never need it.
const serifCore = localFont({
  src: './_fonts/subset/lora-italic-core.woff2',
  preload: false,
  display: 'block',
  adjustFontFallback: false,
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0020-007E, U+00A0, U+2010, U+2013-2014, U+2018-2019, U+201C-201D, U+2026',
    },
  ],
})

const serifExt = localFont({
  src: './_fonts/subset/lora-italic-ext.woff2',
  preload: false,
  display: 'block',
  adjustFontFallback: false,
  declarations: [
    { prop: 'unicode-range', value: 'U+00A1-0137, U+0139-017F, U+03C0' },
  ],
})

const monoCore = localFont({
  src: './_fonts/subset/iosevka-core.woff2',
  preload: true,
  display: 'block',
  adjustFontFallback: false,
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0020-007E, U+00A0, U+2010, U+2013-2014, U+2018-2019, U+201C-201D, U+2026',
    },
  ],
})

const monoExt = localFont({
  src: './_fonts/subset/iosevka-ext.woff2',
  preload: false,
  display: 'block',
  adjustFontFallback: false,
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+00A1-017F, U+02E3, U+03A3, U+03B5, U+03BB, U+03C0, U+03C3, U+03C6, U+2032, U+2074-2078, U+207B, U+2190, U+2192, U+2212, U+221A, U+221E, U+222B, U+2248, U+22F1, U+2423',
    },
  ],
})

// PP Kyoto, the licensed serif. It isn't in this public repository: builds
// that have `KYOTO_FONTS_URL` download it into public/fonts/kyoto/ (see
// scripts/fetch-fonts.mjs). Without it, as in forks, the site keeps the
// open-source serif above.
type KyotoFace = {
  file: string
  weight: number
  style: 'normal' | 'italic'
  // `og` files are for Open Graph images (app/_og.tsx), not the page.
  layer: 'core' | 'ext' | 'og'
  unicodeRange: string
}

// The fetch script writes the manifest last, only after every file arrived.
// It's also traced into server functions (next.config.ts), so dynamically
// rendered pages see it too.
function loadKyoto(): KyotoFace[] | null {
  const manifest = path.join(process.cwd(), 'public/fonts/kyoto/manifest.json')
  if (!existsSync(manifest)) return null
  return JSON.parse(readFileSync(manifest, 'utf8'))
}

const kyoto = loadKyoto()

// Latin text in Chinese posts uses Kyoto too, through a family limited to
// Latin letters, digits and basic punctuation. Dashes, quotes, ellipses and
// the middle dot are left out, so they come from the Chinese serif at CJK
// widths.
const KYOTO_LATIN_RANGE = {
  core: 'U+0020-007E, U+00A0',
  ext: 'U+00A1-00B6, U+00B8-024F',
} as const

const fontFace = (family: string, face: KyotoFace, range: string) => `@font-face {
  font-family: ${family};
  src: url(/fonts/kyoto/${face.file}) format('woff2');
  font-weight: ${face.weight};
  font-style: ${face.style};
  font-display: block;
  unicode-range: ${range};
}`

const kyotoFontFaces = kyoto
  ?.filter((face) => face.layer !== 'og')
  .flatMap((face) => [
    fontFace('Kyoto', face, face.unicodeRange),
    fontFace(
      'KyotoLatin',
      face,
      KYOTO_LATIN_RANGE[face.layer as keyof typeof KYOTO_LATIN_RANGE],
    ),
  ])
  .join('\n')

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    template: '%s - Shu Ding',
    default: 'Shu Ding',
  },
  openGraph: { type: 'website', siteName: 'Shu Ding' },
  // Show the Open Graph image as a large card on X.
  twitter: { card: 'summary_large_image' },
  // Lets feed readers find the feed from any page.
  alternates: {
    types: {
      'application/rss+xml': [
        { url: `${SITE}/feed.xml`, title: 'Shu Ding' },
      ],
    },
  },
}

export const viewport: Viewport = {
  maximumScale: 1,
  colorScheme: 'only light',
  themeColor: '#fcfcfc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      className='overflow-x-hidden touch-manipulation'
      // Keeps the root in page transitions. Otherwise React drops it (inline
      // `none`) when only the page changed, and Safari then paints the
      // entering page live under the overlay, skipping its fade in.
      style={{ viewTransitionName: 'root' }}
    >
      <head>
        {kyoto ? (
          <>
            {/* The nav is in Kyoto Italic on every page. */}
            <link
              rel='preload'
              href='/fonts/kyoto/kyoto-italic-core.woff2'
              as='font'
              type='font/woff2'
              crossOrigin='anonymous'
            />
            <style>{kyotoFontFaces}</style>
          </>
        ) : null}
        <style>{`:root {
  --sans: ${sansCore.style.fontFamily}, ${sansExt.style.fontFamily};
  --serif: ${kyoto ? 'Kyoto, ' : ''}${serifCore.style.fontFamily}, ${serifExt.style.fontFamily};
  --mono: ${monoCore.style.fontFamily}, ${monoExt.style.fontFamily};
  --zh: ${kyoto ? 'KyotoLatin, ' : ''}ShudSerifSC;${
    // Metrics for the quote trim in globals.css (Kyoto's, else Lora's).
    kyoto ? '\n  --serif-ascent: 1.16em;\n  --serif-descent: 0.44em;' : ''
  }
}`}</style>
      </head>
      <body
        className={cn(
          'w-full p-6 sm:p-10 md:p-14',
          'text-sm leading-6 sm:text-[15px] sm:leading-7 md:text-base md:leading-7',
          'text-rurikon-500',
          'antialiased',
        )}
      >
        <div className='fixed sm:hidden h-6 sm:h-10 md:h-14 w-full top-0 left-0 z-30 pointer-events-none content-fade-out' />
        <div className='flex flex-col mobile:flex-row'>
          <Navbar />
          <main className='relative flex-1 max-w-2xl [contain:inline-size]'>
            <div className='absolute w-full h-px opacity-50 bg-rurikon-border right-0 mobile:right-auto mobile:left-0 mobile:w-px mobile:h-full mobile:opacity-100 mix-blend-multiply' />
            <PageTransition>
              <article className='pl-0 pt-6 mobile:pt-0 mobile:pl-6 sm:pl-10 md:pl-14'>
                {children}
              </article>
            </PageTransition>
          </main>
        </div>
        <Analytics />
        {/* Under water from visiting the Water post until a hard reload. */}
        <Water />
        {/* Who the site is about, for search engines and agents. */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              ...AUTHOR,
              worksFor: { '@type': 'Organization', name: 'Vercel', url: 'https://vercel.com' },
            }),
          }}
        />
      </body>
    </html>
  )
}
