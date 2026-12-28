import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projek', href: '#projects' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-slate-800/90 bg-slate-950/80 px-4 py-2.5 shadow-xl shadow-slate-950/60 backdrop-blur-md">
        {/* Kiri: Brand + Monogram */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          <img
            src="favicon.svg"
            alt="Logo Hangar"
            className="h-8 w-8 object-contain transition duration-300 group-hover:scale-105"
          />
          <div className="leading-none">
            <span className="block text-base font-bold tracking-tight text-white">
              <span className="text-sky-400">Hangar.</span>portofolio
            </span>
            <span className="hidden font-mono text-[10px] text-slate-400 sm:block">
              Full-Stack • AI • Infra
            </span>
          </div>
        </a>

        {/* Tengah: Pill Navigasi (Desktop) */}
        <div className="hidden items-center gap-1 rounded-xl border border-slate-800/80 bg-slate-900/70 p-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800/90 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Kanan: Ikon Sosial + Tombol Kontak (Desktop) */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://github.com/print-rizalll"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/m-fahrizal-dani-801428449/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-400"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>

          <a
            href="#contact"
            className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/20 transition hover:bg-sky-400"
          >
            Kontak
          </a>
        </div>

        {/* Tombol Hamburger (HP) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Buka menu navigasi"
          aria-expanded={menuOpen}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 p-2 text-slate-200 transition hover:border-sky-400/50 hover:text-sky-400 md:hidden"
        >
          {menuOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Dropdown Menu HP */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-slate-800/90 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1.5 text-sm text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 font-medium transition hover:bg-slate-900 hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-800/80 pt-3">
              <a
                href="https://github.com/print-rizalll"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-center text-xs font-semibold text-slate-200"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/m-fahrizal-dani-801428449/"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-center text-xs font-semibold text-slate-200"
              >
                LinkedIn
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1.5 rounded-xl bg-sky-500 px-3 py-2.5 text-center font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Kontak
            </a>
          </div>
        </div>
      )}
    </header>
  )
}