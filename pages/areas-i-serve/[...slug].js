import { getLocation, getLocations } from '../../lib/content'
import Page from '../../layouts/Page'
import SeoHead from '../../components/SeoHead'

import Image from 'next/image'
import CustomMarkdown from '../../components/CustomMarkdown'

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
        <article className='container mx-auto px-4 lg:px-32 xl:px-56 article'>
          <h1 className='font-serif font-bold text-5xl md:text-6xl my-8'>{title}</h1>
          <Image src={src} width={width || 1200} height={height || 1200} alt={alt || ''} />
          <CustomMarkdown className='my-8'>
            {content}
          </CustomMarkdown>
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
