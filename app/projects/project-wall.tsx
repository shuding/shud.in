'use client'

import cn from 'clsx'
import { useEffect, useState, type ReactNode } from 'react'

import {
  AISDK,
  Nextjs,
  Nextra,
  Plaintext,
  ReactBestPractices,
  SWR,
  UISDK,
  V0,
  Vercel,
} from '@/components/project-logos'

function ExtLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='break-words decoration-from-font underline underline-offset-2 decoration-rurikon-300 hover:decoration-rurikon-600 focus-visible:outline focus-visible:outline-rurikon-400 focus-visible:rounded-xs focus-visible:outline-offset-1 focus-visible:outline-dotted'
      draggable={false}
    >
      {children}
    </a>
  )
}

interface MainProject {
  id: string
  title: string
  url: string
  logo: ReactNode
  description: ReactNode
}

const mainProjects: MainProject[] = [
  {
    id: 'nextjs',
    title: 'Next.js',
    url: 'https://nextjs.org',
    logo: <Nextjs height={14} />,
    description: (
      <p>
        I’ve been a core maintainer of{' '}
        <ExtLink href='https://nextjs.org'>Next.js</ExtLink> since 2020, working
        closely with the React team. I led the development of Streaming SSR,
        Edge Runtime, React Server Components, Server Actions and other
        architectural improvements (
        <ExtLink href='https://github.com/vercel/next.js/pulls?q=is%3Apr+author%3Ashuding+is%3Aclosed+sort%3Acreated-desc'>
          full contribution list
        </ExtLink>
        ). I also designed and built the Next.js website in{' '}
        <ExtLink href='https://web.archive.org/web/20181229212637/https://nextjs.org/'>
          2018
        </ExtLink>
        .
      </p>
    ),
  },
  {
    id: 'v0',
    title: 'Vercel v0',
    url: 'https://v0.dev',
    logo: <V0 height={14} />,
    description: (
      <p>
        I co-created <ExtLink href='https://v0.dev'>v0</ExtLink> with{' '}
        <ExtLink href='https://jaredpalmer.com'>Jared Palmer</ExtLink>,{' '}
        <ExtLink href='https://maxleiter.com'>Max Leiter</ExtLink>, and{' '}
        <ExtLink href='https://shadcn.com/'>shadcn</ExtLink> in 2023, helped
        design its architecture, and implemented parts of the core AI,
        streaming, rendering pipeline and Design Mode.
      </p>
    ),
  },
  {
    id: 'ai-sdk',
    title: 'Vercel AI SDK',
    url: 'https://github.com/vercel/ai',
    logo: <AISDK height={14} />,
    description: (
      <p>
        I designed the first client-side hook APIs and implemented function
        calling, RSC and data APIs for{' '}
        <ExtLink href='https://sdk.vercel.ai/'>AI SDK</ExtLink>. I also built
        the initial{' '}
        <ExtLink href='https://sdk.vercel.ai/playground'>AI playground</ExtLink>{' '}
        and{' '}
        <ExtLink href='https://sdk.vercel.ai/docs'>documentation site</ExtLink>.
      </p>
    ),
  },
  {
    id: 'ui-sdk',
    title: 'UI SDK',
    url: 'https://ui-sdk.dev',
    logo: <UISDK height={14} />,
    description: (
      <p>
        <ExtLink href='https://ui-sdk.dev'>UI SDK</ExtLink> is a library of
        behaviors for agents to build and drive the next generation of user
        interfaces. I contributed to its core and helped{' '}
        <ExtLink href='https://shadcn.com/'>shadcn</ExtLink> with the initial
        launch.
      </p>
    ),
  },
  {
    id: 'vercel',
    title: 'Vercel',
    url: 'https://vercel.com',
    logo: <Vercel height={14} />,
    description: (
      <p>
        I joined <ExtLink href='https://vercel.com'>Vercel</ExtLink> in 2018 as
        one of the earliest engineers. Notable work includes:{' '}
        <ExtLink href='https://vercel.com/blog/introducing-vercel-og-image-generation-fast-dynamic-social-card-images'>
          Fast Image Generation
        </ExtLink>
        ,{' '}
        <ExtLink href='https://vercel.com/blog/curve-fitting-for-charts-better-visualizations-for-vercel-analytics'>
          Analytics Visualizations
        </ExtLink>
        ,{' '}
        <ExtLink href='https://vercel.com/blog/how-we-made-the-vercel-dashboard-twice-as-fast'>
          Dashboard Performance Improvements
        </ExtLink>
        ,{' '}
        <ExtLink href='https://vercel.com/docs/git'>
          Project-Level Git Integration
        </ExtLink>
        ,{' '}
        <ExtLink href='https://vercel.com/blog/custom-production-branch'>
          Custom Production Branch
        </ExtLink>
        , Usage Dashboard, Advanced Project Settings, Monorepo Pipeline, Deploy
        Button, Dashboard Redesign, etc.
      </p>
    ),
  },
  {
    id: 'react-best-practices',
    title: 'React Best Practices',
    url: 'https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices',
    logo: <ReactBestPractices height={18} />,
    description: (
      <p>
        I created{' '}
        <ExtLink href='https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices'>
          React Best Practices
        </ExtLink>{' '}
        in 2026, a framework of 40+ performance rules for React and Next.js, for
        developers and AI agents (
        <ExtLink href='https://vercel.com/blog/introducing-react-best-practices-5YHsgAKetHewgOB3xbmz3T'>
          announcement
        </ExtLink>
        ).
      </p>
    ),
  },
  {
    id: 'swr',
    title: 'SWR',
    url: 'https://swr.vercel.app',
    logo: <SWR height={13} />,
    description: (
      <p>
        I created <ExtLink href='https://swr.vercel.app'>SWR</ExtLink> with{' '}
        <ExtLink href='https://rauchg.com'>Guillermo Rauch</ExtLink> in 2019 as
        the first hook-based, stale-while-revalidate data fetching library.{' '}
        <ExtLink href='https://evilrabbit.com'>Evil Rabbit</ExtLink> and{' '}
        <ExtLink href='https://paco.me'>Paco Coursey</ExtLink> designed the
        delightful SWR logo.
      </p>
    ),
  },
  {
    id: 'satori',
    title: 'Satori',
    url: 'https://github.com/vercel/satori',
    logo: <Plaintext title='Satori' />,
    description: (
      <>
        <p>
          <ExtLink href='https://github.com/vercel/satori'>Satori</ExtLink> is
          the first CSS-to-SVG render engine that doesn’t need a browser. I
          created it in 2021 for Vercel’s{' '}
          <ExtLink href='https://vercel.com/blog/introducing-vercel-og-image-generation-fast-dynamic-social-card-images'>
            OG Image Generation
          </ExtLink>
          .
        </p>
        <p className='mt-4'>
          Balancing size, performance and compatibility, Satori has become the
          standard way to generate social cards in Web frameworks such as{' '}
          <ExtLink href='https://nextjs.org/docs/app/api-reference/functions/image-response'>
            Next.js
          </ExtLink>
          ,{' '}
          <ExtLink href='https://nuxt.com/modules/og-image'>Nuxt.js</ExtLink>,{' '}
          <ExtLink href='https://github.com/etherCorps/sveltekit-og'>
            SvelteKit
          </ExtLink>
          ,{' '}
          <ExtLink href='https://github.com/shepherdjerred/astro-opengraph-images'>
            Astro
          </ExtLink>
          , and more.
        </p>
      </>
    ),
  },
  {
    id: 'cobe',
    title: 'COBE',
    url: 'https://github.com/shuding/cobe',
    logo: <Plaintext title='COBE' />,
    description: (
      <p>
        <ExtLink href='https://github.com/shuding/cobe'>COBE</ExtLink> is
        perhaps the smallest (5kB) 3D globe for the web, with a minimal style. I
        made it in 2021 to speed up Vercel’s homepage (
        <ExtLink href='https://twitter.com/shuding/status/1475916082875666441'>
          <em>story</em>
        </ExtLink>
        ), and it has become a{' '}
        <ExtLink href='https://x.com/imRazvanBadea/status/1804626727601422681'>
          popular
        </ExtLink>{' '}
        choice for many websites.
      </p>
    ),
  },
  {
    id: 'gpu-lexer',
    title: 'GPU Lexer',
    url: 'https://gpu-lexer.vercel.app/',
    logo: <Plaintext title='GPU Lexer' />,
    description: (
      <p>
        <ExtLink href='https://gpu-lexer.vercel.app'>GPU Lexer</ExtLink> is a
        neural network-powered syntax highlighter that leverages WebGPU for fast
        lexing in the browser, and it’s language-agnostic.
      </p>
    ),
  },
  {
    id: 'nextra',
    title: 'Nextra',
    url: 'https://nextra.site',
    logo: <Nextra height={14} />,
    description: (
      <p>
        <ExtLink href='https://nextra.site'>Nextra</ExtLink> is one of the most
        popular Next.js-based documentation solutions; before it, Next.js had no
        good option. I created it in 2020 and led Nextra v2 in 2022, which
        powers many of my projects’ homepages.
      </p>
    ),
  },
  {
    id: 'react-wrap-balancer',
    title: 'React Wrap Balancer',
    url: 'https://react-wrap-balancer.vercel.app',
    logo: <Plaintext title='React Wrap Balancer' />,
    description: (
      <p>
        <ExtLink href='https://react-wrap-balancer.vercel.app'>
          React Wrap Balancer
        </ExtLink>{' '}
        was created in 2022 to improve typesetting on the Vercel blog, and was
        later ported to Vue and Svelte. I believe it helped push forward the CSS
        standard <code className='inline'>text-wrap: balance</code>.
      </p>
    ),
  },
  {
    id: 'next-view-transitions',
    title: 'Next View Transitions',
    url: 'https://github.com/shuding/next-view-transitions',
    logo: <Plaintext title='Next View Transitions' />,
    description: (
      <p>
        In 2024, I created{' '}
        <ExtLink href='https://github.com/shuding/next-view-transitions'>
          Next View Transitions
        </ExtLink>{' '}
        as the View Transitions API was becoming stable.
      </p>
    ),
  },
]

const funProjects = [
  {
    title: 'SPEC-01/HARDWARE',
    url: 'https://x.com/shuding/status/2121609458325594188',
  },
  {
    title: 'Calculus of Interfaces',
    url: 'https://x.com/shuding/status/2115082810738479363',
  },
  {
    title: 'Zero.js',
    url: 'https://zero-js.vercel.app/',
  },
  {
    title: 'Better All',
    url: 'https://github.com/shuding/better-all',
  },
  {
    title: 'Composable SVG Shaders',
    url: 'https://svg-shaders.vercel.app',
  },
  {
    title: 'Frosted Glass',
    url: 'https://frosted-glass.vercel.app',
  },
  {
    title: 'Legid',
    url: 'https://github.com/shuding/legid',
  },
  {
    title: 'BIDC',
    url: 'https://github.com/shuding/bidc',
  },
  {
    title: 'Scroll Indicator',
    url: 'https://x.com/shuding/status/1698176794124578923',
  },
  {
    title: 'Color Picker',
    url: 'https://x.com/shuding/status/1748813888819179989',
  },
  {
    title: 'Blur Slider',
    url: 'https://x.com/shuding/status/1713297149738307615',
  },
]

function supportsHover() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  )
}

export function ProjectWall() {
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [renderedId, setRenderedId] = useState<string | null>(null)

  const activeProject = mainProjects.find((p) => p.id === activeKey) ?? null
  const renderedProject =
    mainProjects.find((p) => p.id === renderedId) ?? null

  useEffect(() => {
    if (!activeKey) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveKey(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeKey])

  function activateMain(id: string) {
    setActiveKey(id)
    setRenderedId(id)
  }

  return (
    <div
      className='mt-7'
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setActiveKey(null)
      }}
    >
      <div className='flex flex-wrap items-center gap-x-5 gap-y-3.5'>
        {mainProjects.map((project) => {
          const isActive = activeKey === project.id
          const isDimmed = activeKey !== null && !isActive

          return (
            <a
              key={project.id}
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              draggable={false}
              aria-expanded={isActive}
              aria-controls='project-wall-detail'
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') activateMain(project.id)
              }}
              onFocus={() => activateMain(project.id)}
              onClick={(e) => {
                if (!supportsHover()) {
                  e.preventDefault()
                  if (activeKey === project.id) {
                    setActiveKey(null)
                  } else {
                    activateMain(project.id)
                  }
                }
              }}
              className={cn(
                'inline-flex items-center no-underline transition-[color,opacity,filter] duration-200',
                'focus-visible:outline focus-visible:outline-rurikon-400 focus-visible:rounded-xs focus-visible:outline-offset-4 focus-visible:outline-dotted',
                isActive
                  ? 'text-black opacity-100 blur-none'
                  : isDimmed
                    ? 'text-rurikon-900 opacity-35 blur-[2px]'
                    : 'text-rurikon-900 opacity-100 blur-none',
              )}
            >
              {project.logo}
            </a>
          )
        })}

        {funProjects.map((project) => {
          const key = `fun:${project.title}`
          const isActive = activeKey === key
          const isDimmed = activeKey !== null && !isActive

          return (
            <a
              key={project.title}
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              draggable={false}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setActiveKey(key)
              }}
              onFocus={() => setActiveKey(key)}
              className={cn(
                'inline-flex items-center no-underline transition-[color,opacity,filter] duration-200',
                'focus-visible:outline focus-visible:outline-rurikon-400 focus-visible:rounded-xs focus-visible:outline-offset-4 focus-visible:outline-dotted',
                isActive
                  ? 'text-rurikon-600 opacity-100 blur-none'
                  : isDimmed
                    ? 'text-rurikon-300 opacity-35 blur-[2px]'
                    : 'text-rurikon-300 opacity-100 blur-none',
              )}
            >
              <Plaintext title={project.title} />
            </a>
          )
        })}
      </div>

      <div
        id='project-wall-detail'
        className={cn(
          'grid transition-[grid-template-rows,opacity,margin] duration-200 ease-out',
          activeProject
            ? 'grid-rows-[1fr] opacity-100 mt-7'
            : 'grid-rows-[0fr] opacity-0 mt-0',
        )}
        aria-hidden={!activeProject}
      >
        <div className='overflow-hidden'>
          {renderedProject ? (
            <div className='border-y border-rurikon-border py-5 text-rurikon-500'>
              {renderedProject.description}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
