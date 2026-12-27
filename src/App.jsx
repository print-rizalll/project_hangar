import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Projects />
      </main>

      <footer
        id="contact"
        className="border-t border-slate-800 py-12 text-center text-sm text-slate-400"
      >
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-base font-medium text-white">
            Tertarik berkolaborasi atau diskusi projek?
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <a
              href="mailto:muhammadfahrizaldani@google.com"
              className="transition hover:text-sky-400"
            >
              Email
            </a>
            <a
              href="https://github.com/print-rizalll"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-400"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/m-fahrizal-dani-801428449/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-400"
            >
              LinkedIn
            </a>
          </div>
          <p className="mt-8 text-xs text-slate-500">
            © {new Date().getFullYear()} Rizal. Dibangun dengan React &
            Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  )
}