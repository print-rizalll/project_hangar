import { useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Reveal from './components/Reveal'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from './data/links'

export default function App() {
  const [toastMessage, setToastMessage] = useState('')
  const timerRef = useRef(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setToastMessage('Email sudah disalin.')
    } catch {
      setToastMessage(`Gagal menyalin. Salin manual: ${EMAIL}`)
    }

    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setToastMessage('')
    }, 2800)
  }

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
      </main>

      <footer id="contact" className="on-deep scroll-mt-16 bg-deep pt-10 pb-6 lg:pt-12">
        <div className="container-page">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <h2 className="text-xl font-semibold tracking-tight text-page">
                Mau ngobrol atau kerja bareng?
              </h2>
              <p className="mt-2 max-w-lg text-base text-on-deep">
                Saya terbuka untuk magang, freelance, atau kerja remote di
                bidang web, AI, dan infrastruktur.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a href={`mailto:${EMAIL}`} className="btn btn-on-deep">
                Kirim email
              </a>
              <button type="button" onClick={handleCopyEmail} className="btn btn-outline-on-deep">
                Salin email
              </button>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col gap-3 border-t border-deep-line pt-5 text-on-deep sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs">
              © {new Date().getFullYear()} Muhammad Fahrizal Dani. Dibuat pakai
              React dan Tailwind CSS.
            </p>
            <div className="flex gap-6 text-sm font-medium">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="underline-offset-4 hover:text-page hover:underline">
                GitHub
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="underline-offset-4 hover:text-page hover:underline">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>

      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-x-6 bottom-6 z-50 rounded-control border border-line-strong bg-page px-4 py-3 text-sm text-ink transition-all duration-200 sm:right-6 sm:left-auto ${
          toastMessage
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        {toastMessage}
      </div>
    </div>
  )
}
