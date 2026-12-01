import { useEffect } from 'react'
import { marked } from 'marked'
import Header from '../components/Header'
import Footer from '../components/Footer'
import policy from '../content/legal/privacy.md?raw'

const html = marked.parse(policy)

export default function Privacy() {
  useEffect(() => {
    document.title = 'Privacy Policy — Talkeasy'
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main>
        <header className="py-16 sm:py-20 bg-cream">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold font-heading text-teal leading-tight">
              Privacy Policy
            </h1>
          </div>
        </header>
        <div className="py-12 sm:py-16 bg-white">
          <div
            className="blog-prose max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </main>
      <Footer />
    </>
  )
}
