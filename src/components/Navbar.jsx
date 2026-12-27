import { useState } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Projek', href: '#projects' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/75 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="text-lg font-bold tracking-tight text-white transition hover:opacity-90"
        >
          Rizal<span className="text-sky-400">.dev</span>
        </a>

        {/* Menu Desktop */}
        <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-lg border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 font-medium text-sky-300 transition hover:bg-sky-500 hover:text-slate-950"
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
          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-200 transition hover:border-sky-400/50 hover:text-sky-400 md:hidden"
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
        <div className="border-t border-slate-800/80 bg-slate-950/95 px-6 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-3 text-sm text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 transition hover:bg-slate-900 hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-lg bg-sky-500 px-3 py-2.5 text-center font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Kontak
            </a>
          </div>
        </div>
      )}
    </header>
  )
}