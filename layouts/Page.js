import Header from "../components/Header"
import Footer from "../components/Footer"

const Page = ({ children }) => {
  return (
    <>
      <Header />
      <main className="md:mt-24 min-h-[85vh]">
        {children}
      </main>
      <Footer />
    </>
  )
}

export default Page
