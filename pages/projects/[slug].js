import Link from 'next/link'
import Image from 'next/image'
import "react-responsive-carousel/lib/styles/carousel.min.css"
import { Carousel } from 'react-responsive-carousel'

import { getProject, getProjects } from '../../lib/content'
import Page from '../../layouts/Page'
import SeoHead from '../../components/SeoHead'
import CustomMarkdown from '../../components/CustomMarkdown'
import { ArrowLeft, ArrowRight } from '../../components/Icons'
import { ProjectLinks, TechTags } from '../../components/ProjectMeta'

const Project = ({ project, nextProject }) => {
  const { title, description, sliderImages, seo, tags, links } = project
  const { metaTitle, metaDescription, metaRobots } = seo

  return (
    <>
      <SeoHead
        title={metaTitle}
        description={metaDescription}
        robots={metaRobots}
      />
      <Page>
        <article>
          <header className="container pt-12 md:pt-16">
            <Link href="/#work" className="inline-flex items-center gap-2 text-sm font-medium text-ink-600 transition hover:text-ink">
              <ArrowLeft /> All work
            </Link>
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="eyebrow">Project</p>
                <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
                <TechTags tags={tags} className="mt-7" />
                <ProjectLinks links={links} title={title} className="mt-7" />
              </div>
              <CustomMarkdown className="prose-elegant lg:col-span-7 lg:pt-12">{description}</CustomMarkdown>
            </div>
          </header>

          <div className="container mt-14 md:mt-20">
            <div className="project-carousel overflow-hidden rounded-[1.75rem] bg-white p-2 shadow-card ring-1 ring-ink/5 sm:p-3">
              <Carousel showThumbs={false} showStatus={false} infiniteLoop useKeyboardArrows swipeable emulateTouch>
                {sliderImages.map(({ src, width, height, alt }, index) => (
                  <div key={src} className="flex h-[22rem] items-center justify-center rounded-[1.25rem] bg-paper-100 px-12 pb-10 pt-4 sm:h-[min(68vh,40rem)] sm:px-16 sm:pt-6">
                    <Image
                      src={src}
                      width={width}
                      height={height}
                      alt={alt || `${title} screenshot ${index + 1}`}
                      className="!h-full !w-auto max-w-full rounded-lg object-contain drop-shadow-[0_14px_24px_rgba(23,24,27,0.16)]"
                    />
                  </div>
                ))}
              </Carousel>
            </div>
          </div>
        </article>

        <section className="container py-20 md:py-28">
          <div className="grid gap-4 md:grid-cols-2">
            <Link href={`/projects/${nextProject.slug}`} className="group flex items-center justify-between gap-6 rounded-[1.75rem] border border-ink/10 bg-white p-8 transition hover:border-sage-300 hover:shadow-card">
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Next project</span>
                <span className="mt-2 block font-display text-3xl">{nextProject.title}</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-sage-600 transition group-hover:translate-x-1" />
            </Link>
            <Link href="/#contact" className="group flex items-center justify-between gap-6 rounded-[1.75rem] bg-ink p-8 text-paper transition hover:bg-sage-800">
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-sage-200">Have a project in mind?</span>
                <span className="mt-2 block font-display text-3xl">Let's talk</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </Page>
    </>
  )
}

export default Project

export async function getStaticProps({ params }) {
  const project = getProject(params.slug)

  if (!project) {
    return {
      notFound: true
    }
  }

  const projects = getProjects()
  const next = projects[(projects.findIndex(({ slug }) => slug === project.slug) + 1) % projects.length]

  return {
    props: {
      project,
      nextProject: { slug: next.slug, title: next.title }
    }
  }
}

export async function getStaticPaths() {
  const paths = getProjects().map(({ slug }) => ({ params: { slug } }))
  return { paths, fallback: false }
}
