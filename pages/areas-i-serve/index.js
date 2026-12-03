import Link from 'next/link'
import { getLocations } from '../../lib/content'
import Page from '../../layouts/Page'
import SeoHead from '../../components/SeoHead'

const Index = ({ locations }) => {
  return (
    <>
      <SeoHead
        title="Areas I Serve"
        description="I am available to design and develop websites accross the world. Currently, I'm located in Massachusetts and serve some of the below areas."
      />
      <Page>
        <section className='px-4 lg:px-32 xl:px-56'>
          <h1 className='font-serif text-6xl font-bold highlight inline-block mb-8'>Areas I Serve</h1>
          <p className="mb-4">I am available to design and develop websites accross the world. Currently, I'm located in Massachusetts and serve some of the below areas.</p>
          <ul className="columns-2 gap-4">
            {locations.map(({ locationName, slug }) => {
              return (
                <li key={slug} className="mb-4">
                  <Link href={'/areas-i-serve/' + slug} className="font-bold">{locationName}</Link>
                </li>
              )
            })}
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
