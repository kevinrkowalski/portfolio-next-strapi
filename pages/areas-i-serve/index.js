import Link from 'next/link'

import { getLocations } from '../../lib/content'
import Page from '../../layouts/Page'
import SeoHead from '../../components/SeoHead'
import { ArrowRight } from '../../components/Icons'

const Index = ({ locations }) => {
  return (
    <>
      <SeoHead
        title="Areas I Serve"
        description="I am available to design and develop websites across the world. Currently, I'm located in Massachusetts and serve some of the areas below."
      />
      <Page>
        <section className="container py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow">Service areas</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">Areas I serve</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-600">
              I am available to design and develop websites across the world. Currently, I'm located in Massachusetts and
              serve some of the areas below.
            </p>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map(({ locationName, slug }) => (
              <li key={slug}>
                <Link href={'/areas-i-serve/' + slug} className="group flex items-center justify-between gap-6 rounded-[1.5rem] border border-ink/10 bg-white p-7 transition hover:border-sage-300 hover:shadow-card">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Web development</span>
                    <span className="mt-2 block font-display text-3xl">{locationName}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-sage-600 transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Page>
    </>
  )
}

export default Index

export async function getStaticProps() {
  const locations = getLocations().map(({ locationName, slug }) => ({ locationName, slug }))

  return {
    props: {
      locations
    }
  }
}
