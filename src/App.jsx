import { useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Reveal from './components/Reveal'

const EMAIL = 'muhammadfahrizaldani@gmail.com'

export default function App() {
  const [toastMessage, setToastMessage] = useState('')
  const timerRef = useRef(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setToastMessage('Email berhasil disalin ke clipboard!')
    } catch {
      setToastMessage(`Salin manual: ${EMAIL}`)
    }

    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setToastMessage('')
    }, 2800)
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-950 text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      {/* Lapisan Background: Grid + Cahaya Ambient */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="bg-grid-pattern absolute inset-0 opacity-60" />
        <div className="absolute -top-32 left-1/2 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      {/* Konten Utama */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Timeline />
          <Projects />
        </main>

        <footer id="contact" className="mx-auto max-w-5xl px-6 pt-8 pb-16">
          <Reveal>
            <div className="rounded-3xl border border-slate-800/90 bg-gradient-to-b from-slate-900/80 to-slate-950/90 p-8 text-center backdrop-blur-md sm:p-12">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Tertarik berkolaborasi atau diskusi projek?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-slate-400 sm:text-base">
                Terbuka untuk peluang magang, proyek freelance, maupun kerja
                remote di bidang pengembangan web, AI, dan infrastruktur.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  Kirim Email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-400/10 px-5 py-2.5 text-sm font-semibold text-sky-300 transition hover:bg-sky-400/20"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  Salin Email
                </button>

                <a
                  href="https://github.com/print-rizalll"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/m-fahrizal-dani-801428449/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          <p className="mt-8 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Muhammad Fahrizal Dani. Dibangun dengan
            React & Tailwind CSS.
          </p>
        </footer>
      </div>

      {/* Notifikasi Kecil (Toast) */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-sky-400/40 bg-slate-900/95 px-4 py-3 text-sm font-medium text-sky-200 shadow-2xl shadow-sky-950/60 backdrop-blur-md transition-all duration-300 ${
          toastMessage
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-xs text-emerald-400">
          ✓
        </span>
        <span>{toastMessage}</span>
      </div>
    </div>
  )
}