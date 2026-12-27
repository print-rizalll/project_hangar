export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-bold tracking-tight text-white">
          Rizal<span className="text-sky-400">hangar</span>
        </a>

        <div className="flex items-center gap-6 text-sm text-slate-300">
          <a href="#skills" className="transition hover:text-sky-400">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-sky-400">
            Projek
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 font-medium text-sky-300 transition hover:bg-sky-500 hover:text-slate-950"
          >
            Kontak
          </a>
        </div>
      </nav>
    </header>
  )
}