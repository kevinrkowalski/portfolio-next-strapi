import Link from 'next/link'
import Image from 'next/image'

import { getLocation, getLocations } from '../../lib/content'
import Page from '../../layouts/Page'
import SeoHead from '../../components/SeoHead'
import CustomMarkdown from '../../components/CustomMarkdown'
import { ArrowLeft, ArrowRight } from '../../components/Icons'

const Location = ({ location }) => {
  const { title, content, featuredImage, seo } = location
  const { src, width, height, alt } = featuredImage
  const { metaTitle, metaDescription, metaRobots, structuredData } = seo

  return (
    <>
      <SeoHead
        title={metaTitle}
        description={metaDescription}
        robots={metaRobots}
      />
      <Page>
        <article className="container py-12 md:py-16">
          <div className="mx-auto max-w-3xl">
            <Link href="/areas-i-serve/" className="inline-flex items-center gap-2 text-sm font-medium text-ink-600 transition hover:text-ink">
              <ArrowLeft /> Areas I serve
            </Link>
            <p className="eyebrow mt-10">{location.locationName}</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
          </div>
          <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[1.75rem] shadow-card">
            <Image src={src} width={width || 1200} height={height || 800} alt={alt || ''} className="aspect-[16/9] h-auto w-full object-cover" priority />
          </div>
          <CustomMarkdown className="prose-elegant mx-auto mt-14 max-w-3xl">
            {content}
          </CustomMarkdown>
          <div className="mx-auto mt-16 max-w-3xl">
            <Link href="/#contact" className="group flex items-center justify-between gap-6 rounded-[1.75rem] bg-ink p-8 text-paper transition hover:bg-sage-800">
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-sage-200">Free consultation</span>
                <span className="mt-2 block font-display text-3xl">Start your website today</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 transition group-hover:translate-x-1" />
            </Link>
          </div>
          {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />}
        </article>
      </Page>
    </>
  )
}

export default Location

export async function getStaticProps({ params }) {
  const location = getLocation(params.slug.join('/'))

  if (!location) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      location
    }
  }
}

export async function getStaticPaths() {
  const paths = getLocations().map(({ slug }) => ({ params: { slug: slug.split('/') } }))
  return { paths, fallback: false }
}
