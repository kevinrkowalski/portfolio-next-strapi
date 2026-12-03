import Link from 'next/link'
import Image from 'next/image'

import SeoHead from '../components/SeoHead'
import Page from '../layouts/Page'
import { ArrowRight, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from '../components/Icons'
import { ProjectLinks, TechTags } from '../components/ProjectMeta'
import { getExcerpt } from '../helpers/helpers'
import { getProjects, getSkills } from '../lib/content'
import kevinImg from '../public/img/kevin.webp'

const contactLinks = [
  { href: 'mailto:kevinrkowalski@gmail.com', label: 'Email', value: 'kevinrkowalski@gmail.com', Icon: MailIcon },
  { href: 'tel:401-484-1232', label: 'Phone', value: '(401) 484-1232', Icon: PhoneIcon },
  { href: 'https://github.com/kevinrkowalski', label: 'GitHub', value: 'github.com/kevinrkowalski', Icon: GithubIcon },
  { href: 'https://www.linkedin.com/in/kevin-r-kowalski/', label: 'LinkedIn', value: 'linkedin.com/in/kevin-r-kowalski', Icon: LinkedinIcon },
]

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kevin Kowalski',
  jobTitle: 'Web Developer',
  url: 'https://kevinkowalski.dev/',
  sameAs: ['https://github.com/kevinrkowalski', 'https://www.linkedin.com/in/kevin-r-kowalski/'],
}

export default function Home({ projects, skills }) {
  return (
    <>
      <SeoHead
        title="Kevin Kowalski | Web Developer in Massachusetts"
        description="Kevin Kowalski is a web designer and developer for hire. Check out some of my latest work or reach out and start a project!"
      />
      <Page>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {/* Hero */}
        <section className="container grid items-center gap-14 py-14 md:py-20 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow">Web developer &middot; Massachusetts</p>
            <h1 className="mt-6 font-display text-[3.4rem] leading-[1.02] tracking-tight sm:text-7xl lg:text-[5rem]">
              Hello! I'm <em className="text-sage-600">Kevin Kowalski</em>.
            </h1>
            <p className="mt-7 text-lg font-medium text-ink-800">Web developer building with Next.js, SvelteKit &amp; WordPress</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-600">
              I build and maintain production websites. Day to day, I keep a law firm's website updated and running
              smoothly, and I design and develop websites for small businesses, from custom WordPress themes to
              modern JavaScript frameworks.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/#work" className="btn-primary">See my work <ArrowRight /></Link>
              <Link href="/#contact" className="btn-ghost">Get in touch</Link>
              <a href="https://github.com/kevinrkowalski" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/kevin-r-kowalski/" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[22rem] lg:ml-auto lg:mr-0">
              <div className="absolute -inset-3 rounded-t-full rounded-b-[2.25rem] border border-sage-300/70" aria-hidden="true" />
              <Image
                src={kevinImg}
                alt="Kevin Kowalski"
                priority
                sizes="(min-width: 1024px) 22rem, 80vw"
                className="relative aspect-[4/5] w-full rounded-t-full rounded-b-[2rem] object-cover shadow-lift"
              />
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="border-t border-ink/10 py-20 md:py-28">
          <div className="container">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">My portfolio</p>
                <h2 className="mt-5 font-display text-5xl leading-tight sm:text-6xl">Previous work</h2>
              </div>
              <p className="max-w-sm text-ink-600">A few recent projects, from a first website for a small practice to a full rebuild of a broken site.</p>
            </div>

            <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
              {projects.map((project, index) => {
                const { title, description, featuredImage, slug, tags, links } = project
                const reverse = index % 2 === 1
                return (
                  <article key={slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    <Link
                      href={`/projects/${slug}`}
                      className={`group block lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}
                      aria-label={`View the ${title} project`}
                    >
                      <div className="overflow-hidden rounded-[1.75rem] bg-white p-2 shadow-card ring-1 ring-ink/5 transition duration-500 group-hover:shadow-lift">
                        <Image
                          src={featuredImage.src}
                          width={featuredImage.width}
                          height={featuredImage.height}
                          alt={featuredImage.alt || title}
                          className="h-auto w-full rounded-[1.25rem] transition duration-700 group-hover:scale-[1.015]"
                        />
                      </div>
                    </Link>
                    <div className="lg:col-span-5">
                      <span className="font-display text-2xl italic text-sage-500">{String(index + 1).padStart(2, '0')}</span>
                      <h3 className="mt-2 font-display text-4xl leading-tight sm:text-[2.75rem]">{title}</h3>
                      <TechTags tags={tags} className="mt-5" />
                      <p className="mt-5 leading-relaxed text-ink-600">{getExcerpt(description)}</p>
                      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                        <Link href={`/projects/${slug}`} className="link-arrow">
                          View project <ArrowRight /><span className="sr-only"> about my {title} project</span>
                        </Link>
                        <ProjectLinks links={links} title={title} />
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="bg-ink py-20 text-paper md:py-28">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow eyebrow-light">My skills</p>
              <h2 className="mt-5 font-display text-5xl leading-tight sm:text-6xl">What I work with</h2>
              <p className="mt-5 text-balance text-paper/70">The languages, frameworks and platforms I use to design, build and ship websites and web apps.</p>
            </div>
            <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {skills.map(({ name, src, width, height }) => (
                <li key={name} className="flex flex-col items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-6 text-center transition hover:border-sage-300/50 hover:bg-white/[0.07]">
                  <Image src={src} width={width} height={height} alt="" loading="eager" className="h-9 w-9 object-contain" />
                  <span className="text-sm font-medium tracking-wide text-paper/90">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 md:py-28">
          <div className="container grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Let's work together</p>
              <h2 className="mt-5 font-display text-5xl leading-tight sm:text-6xl">Contact me</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-600">
                I can't wait to discuss your needs for a new website. Let's chat and turn your ideas into a digital reality!
              </p>
              <ul className="mt-10 space-y-5">
                {contactLinks.map(({ href, label, value, Icon }) => (
                  <li key={label}>
                    <a href={href} className="group flex items-center gap-4" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-sage-600 transition group-hover:border-sage-400">
                        <Icon />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">{label}</span>
                        <span className="block font-medium text-ink [overflow-wrap:anywhere] group-hover:text-sage-700">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <form action="https://formspree.io/f/xjvdknyy" method="POST" className="rounded-[1.75rem] bg-white p-6 shadow-card ring-1 ring-ink/5 sm:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="field-label">Name</label>
                    <input type="text" id="name" name="name" autoComplete="name" required className="field" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">Email</label>
                    <input type="email" id="email" name="email" autoComplete="email" required className="field" placeholder="you@example.com" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="field-label">Message</label>
                    <textarea id="message" name="message" rows={6} required className="field resize-y" placeholder="Tell me a little about your project" />
                  </div>
                </div>
                <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">Let's talk <ArrowRight /></button>
              </form>
            </div>
          </div>
        </section>
      </Page>
    </>
  )
}

export async function getStaticProps() {
  return {
    props: {
      projects: getProjects(),
      skills: getSkills()
    }
  }
}
