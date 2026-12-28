import { useState } from 'react'
import Reveal from './Reveal'
import Skills from './Skills'
import Timeline from './Timeline'

export default function About() {
  const [imgError, setImgError] = useState(false)
  const [showMore, setShowMore] = useState(false)

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Sisi Kiri: Komposisi Foto Dinamis */}
        <Reveal className="lg:col-span-5">
          <div className="group relative mx-auto max-w-[300px] sm:max-w-[330px]">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-sky-500/25 via-cyan-400/10 to-indigo-500/25 opacity-75 blur-2xl transition duration-500 group-hover:opacity-100" />
            <div className="absolute inset-0 rotate-3 rounded-[2rem] border border-sky-400/30 bg-slate-900/40 transition duration-500 group-hover:rotate-6 group-hover:border-sky-400/50" />
            <div className="absolute inset-0 -rotate-2 rounded-[2rem] border border-indigo-400/20 bg-slate-900/30 transition duration-500 group-hover:-rotate-3" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-950 shadow-2xl shadow-sky-950/50">
              {!imgError ? (
                <img
                  src="/images/profile.png"
                  alt="Foto profil Muhammad Fahrizal Dani"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-500/20 via-slate-900 to-indigo-500/20 p-6 text-center">
                  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-6xl font-extrabold text-transparent">
                    R
                  </span>
                  <span className="mt-3 text-xs text-slate-400">
                    Taruh foto di public/images/profile.jpg
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

              <div className="absolute bottom-4 left-4">
                <p className="text-sm font-bold text-white">Rizal</p>
                <p className="font-mono text-[11px] text-sky-300">
                  @print-rizalll
                </p>
              </div>
            </div>

            <div className="absolute top-6 -left-3 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 shadow-xl backdrop-blur-md transition duration-500 group-hover:-translate-y-1 sm:-left-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Campus
              </p>
              <p className="text-xs font-semibold text-sky-300">
                UNMUL • IF &apos;25
              </p>
            </div>

            <div className="absolute -right-3 -bottom-4 flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 shadow-xl backdrop-blur-md transition duration-500 group-hover:translate-y-1 sm:-right-5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-slate-200">
                Samarinda, Kaltim
              </span>
            </div>
          </div>
        </Reveal>

        {/* Sisi Kanan: Bio Editorial & Bento Mini-Cards */}
        <Reveal delay={120} className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
            <span className="h-px w-8 bg-sky-400/60" />
            About Me
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Muhammad Fahrizal Dani
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            Saya mahasiswa Teknik Informatika di{' '}
            <span className="font-medium text-white">
              Universitas Mulawarman
            </span>{' '}
            yang menikmati proses membangun sistem dari ujung ke ujung—mulai
            dari antarmuka web modern dengan React, backend yang rapi
            menggunakan Django, hingga integrasi AI berbasis API.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Di luar pengembangan web, saya aktif mengulik administrasi server
            Linux, perancangan topologi jaringan, serta eksplorasi keamanan
            siber dan OSINT di lingkungan lab lokal.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-slate-900/80">
              <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                01 / Build
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                Full-Stack Web
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Django, React, & AI Integration
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-slate-900/80">
              <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                02 / Infra
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                Linux & Security
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Ubuntu Server, Network & OSINT
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-slate-900/80">
              <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                03 / Status
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                Open to Work
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Internship, Freelance & Remote
              </p>
            </div>
          </div>

          {/* Tombol Trigger: More About Me */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              aria-expanded={showMore}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-xl border border-sky-400/40 bg-gradient-to-r from-sky-500/15 via-cyan-500/10 to-indigo-500/15 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-950/30 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-sky-500/20"
            >
              <span>{showMore ? 'Sembunyikan Detail' : 'More About Me'}</span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-lg bg-sky-400/20 text-sky-300 transition-transform duration-300 ${
                  showMore ? 'rotate-180' : 'group-hover:translate-y-0.5'
                }`}
              >
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </button>

            <span className="text-xs text-slate-400">
              {showMore
                ? 'Menampilkan Tech Stack, Pendidikan & Pengalaman'
                : 'Lihat Tech Stack, Pendidikan & Pengalaman'}
            </span>
          </div>
        </Reveal>
      </div>

      {/* Panel Expandable Halus (Keahlian + Timeline) */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          showMore
            ? 'mt-12 grid-rows-[1fr] opacity-100'
            : 'mt-0 grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`relative rounded-3xl border border-slate-800/90 bg-slate-900/55 p-5 shadow-2xl shadow-sky-950/30 backdrop-blur-md transition-transform duration-500 sm:p-8 ${
              showMore ? 'translate-y-0' : '-translate-y-3'
            }`}
          >
            {/* Garis Aksen Gradasi di Tepi Atas Panel */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />

            <div className="space-y-8">
              <Skills />
              <Timeline />
            </div>

            <div className="mt-8 flex justify-center border-t border-slate-800/80 pt-5">
              <button
                type="button"
                onClick={() => setShowMore(false)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-slate-400 transition hover:bg-slate-800/70 hover:text-sky-300"
              >
                <span>Tutup Detail</span>
                <span>↑</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}