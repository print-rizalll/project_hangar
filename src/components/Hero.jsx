import Reveal from './Reveal'

const coreStack = ['Django', 'React', 'Python', 'Gemini API', 'Linux', 'OSINT']

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 pt-6 pb-14 lg:pt-8 lg:pb-16"
    >
      {/* Top Status Strip — mengisi bagian atas Hero secara fungsional */}
      <Reveal>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/50 px-4 py-2.5 backdrop-blur-sm">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium text-sky-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to Internship, Freelance & Remote</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-slate-400">
            <span>UNMUL • Teknik Informatika</span>
            <span className="hidden text-slate-700 sm:inline">|</span>
            <span className="text-slate-300">Samarinda, ID</span>
          </div>
        </div>
      </Reveal>

      {/* Grid Utama Hero */}
      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Sisi Kiri: Headline, Subheadline, CTA & Core Stack */}
        <Reveal className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Halo, saya{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Rizal
              </span>
              . Membangun aplikasi web, integrasi AI, & infrastruktur yang
              andal.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Mahasiswa Teknik Informatika Universitas Mulawarman yang fokus
              pada pengembangan Full-Stack (Django & React), integrasi AI,
              administrasi server Linux & jaringan, serta eksplorasi keamanan
              siber dan OSINT.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:bg-sky-400"
              >
                Lihat Projek
              </a>
              <a
                href="#about"
                className="rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-sky-300"
              >
                Tentang Saya
              </a>
            </div>
          </div>

          {/* Core Stack Bar di bawah CTA agar seimbang dengan kolom kanan */}
          <div className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-900/45 p-4 backdrop-blur-sm">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Core Technologies
              </span>
              <span className="font-mono text-[11px] text-sky-400">
                Production & Lab
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {coreStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Sisi Kanan: Terminal Profile + 2 Kartu Bento */}
        <Reveal delay={120} className="flex flex-col gap-3 lg:col-span-5">
{/* Kartu Terminal dengan Flex Column + Mini Output Console */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-sky-950/40 backdrop-blur-md">
            {/* Header Window */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                ~/rizal.json
              </span>
              <span className="font-mono text-[10px] text-emerald-400">
                ● active
              </span>
            </div>

            {/* Area Kode JSON (flex-1 agar otomatis mengisi ruang tersisa) */}
            <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-300">
              <code>
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">1</span>
                <span className="text-slate-500">{'{'}</span>
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">2</span>{'  '}
                <span className="text-sky-400">&quot;name&quot;</span>:{' '}
                <span className="text-emerald-300">&quot;Muhammad Fahrizal Dani&quot;</span>,
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">3</span>{'  '}
                <span className="text-sky-400">&quot;role&quot;</span>:{' '}
                <span className="text-emerald-300">&quot;Full-Stack &amp; AI Builder&quot;</span>,
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">4</span>{'  '}
                <span className="text-sky-400">&quot;campus&quot;</span>:{' '}
                <span className="text-emerald-300">&quot;Universitas Mulawarman&quot;</span>,
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">5</span>{'  '}
                <span className="text-sky-400">&quot;location&quot;</span>:{' '}
                <span className="text-emerald-300">&quot;Samarinda, Indonesia&quot;</span>,
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">6</span>{'  '}
                <span className="text-sky-400">&quot;focus&quot;</span>: [
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">7</span>{'    '}
                <span className="text-amber-300">&quot;Django &amp; React&quot;</span>,
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">8</span>{'    '}
                <span className="text-amber-300">&quot;AI Integration&quot;</span>,
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">9</span>{'    '}
                <span className="text-amber-300">&quot;Linux, Network &amp; OSINT&quot;</span>
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">10</span>{'  '}],
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">11</span>{'  '}
                <span className="text-sky-400">&quot;available&quot;</span>:{' '}
                <span className="text-indigo-400">true</span>
                {'\n'}
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-600">12</span>
                <span className="text-slate-500">{'}'}</span>
              </code>
            </pre>

            {/* Mini Terminal Output ala VS Code */}
            <div className="shrink-0 border-t border-slate-800/80 bg-slate-950/60 px-4 py-2.5 font-mono text-[11px]">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-sky-400">➜</span>
                <span className="text-slate-300">status --check</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-emerald-400">
                <span>✓</span>
                <span className="text-slate-300">
                  Open for Internship, Freelance &amp; Remote
                </span>
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-sky-400" />
              </div>
            </div>

            {/* Footer Status Bar (selalu menempel di dasar kartu) */}
            <div className="flex shrink-0 items-center justify-between border-t border-slate-800/80 bg-slate-950/90 px-4 py-2 font-mono text-[10px] text-slate-500">
              <span>JSON • UTF-8</span>
              <span>Ln 12, Col 1</span>
              <span className="text-sky-400/90">Ready to deploy</span>
            </div>
          </div>

          {/* 2 Kartu Bento Ringkas di Bawah Terminal */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://github.com/print-rizalll"
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-slate-800/90 bg-slate-900/60 p-3.5 backdrop-blur-sm transition hover:border-sky-400/50 hover:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  GitHub
                </span>
                <span className="text-xs text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-sky-400">
                  ↗
                </span>
              </div>
              <p className="mt-1.5 truncate text-sm font-bold text-white">
                @print-rizalll
              </p>
              <p className="text-[11px] text-slate-400">Repositori & Kode</p>
            </a>

            <a
              href="#contact"
              className="group rounded-2xl border border-slate-800/90 bg-slate-900/60 p-3.5 backdrop-blur-sm transition hover:border-emerald-400/50 hover:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Availability
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <p className="mt-1.5 text-sm font-bold text-white">
                Fast Response
              </p>
              <p className="text-[11px] text-slate-400">Magang & Remote</p>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}