export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28"
    >
      {/* Sisi Kiri: Perkenalan */}
      <div className="lg:col-span-7">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-medium text-sky-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400"></span>
          </span>
          Open to Internship, Freelance & Remote
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-tight">
          Halo, saya{' '}
          <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            Rizal
          </span>
          . Membangun aplikasi web, integrasi AI, & infrastruktur yang andal.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Mahasiswa Teknik Informatika Universitas Mulawarman yang fokus pada pengembangan Full-Stack (Django & React), integrasi AI, administrasi server Linux & jaringan, serta eksplorasi keamanan siber dan OSINT.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:bg-sky-400"
          >
            Lihat Projek
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-sky-300"
          >
            Hubungi Saya
          </a>
        </div>
      </div>

      {/* Sisi Kanan: Kartu Terminal Developer */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-sky-950/40 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80"></span>
              <span className="h-3 w-3 rounded-full bg-amber-400/80"></span>
              <span className="h-3 w-3 rounded-full bg-emerald-400/80"></span>
            </div>
            <span className="font-mono text-xs text-slate-500">
              profile.json
            </span>
          </div>

          <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-slate-300 sm:text-sm">
            <code>
              <span className="text-slate-500">{'{'}</span>
              {'\n'}  <span className="text-sky-400">"role"</span>:{' '}
              <span className="text-emerald-300">"Informatics Student"</span>,
              {'\n'}  <span className="text-sky-400">"focus"</span>: [
              {'\n'}    <span className="text-amber-300">"Full-Stack Web"</span>,
              {'\n'}    <span className="text-amber-300">"AI Integration"</span>,
              {'\n'}    <span className="text-amber-300">"Networking & Sec"</span>
              {'\n'}  ],
              {'\n'}  <span className="text-sky-400">"status"</span>:{' '}
              <span className="text-emerald-300">"Building projects"</span>
              {'\n'}
              <span className="text-slate-500">{'}'}</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}