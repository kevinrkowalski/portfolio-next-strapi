import { getProject, getProjects } from '../../lib/content'
import Page from '../../layouts/Page'
import SeoHead from '../../components/SeoHead'

import "react-responsive-carousel/lib/styles/carousel.min.css"
import { Carousel } from 'react-responsive-carousel'
import Image from 'next/image'

const Project = ({ project }) => {
  const { title, description, sliderImages, seo } = project
  const { metaTitle, metaDescription, metaRobots } = seo

  return (
    <>
      <SeoHead
        title={metaTitle}
        description={metaDescription}
        robots={metaRobots}
      />
      <Page>
        <article className='container mx-auto'>
          <h1 className='font-serif text-6xl font-bold highlight inline'>{title}</h1>
          <p className='my-8'>{description}</p>
          <Carousel showThumbs={false} className="mb-8">
            {sliderImages.map(({ src, width, height, alt }) => (
              <Image key={src} src={src} width={width} height={height} alt={alt || title} />
            ))}
          </Carousel>
        </article>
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

  return {
    props: {
      project
    }
  }
}

export async function getStaticPaths() {
  const paths = getProjects().map(({ slug }) => ({ params: { slug } }))
  return { paths, fallback: false }
}
