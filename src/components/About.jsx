import { useState } from 'react'
import Reveal from './Reveal'

export default function About() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <div className="grid items-center gap-8 rounded-3xl border border-slate-800/80 bg-slate-900/50 p-6 backdrop-blur-sm sm:p-10 md:grid-cols-12">
          {/* Foto Profil */}
          <div className="flex justify-center md:col-span-4">
            <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-2 border-sky-400/30 bg-slate-950 shadow-xl shadow-sky-950/40 sm:h-56 sm:w-56">
              {!imgError ? (
                <img
                  src="/images/profile.jpg"
                  alt="Foto profil Muhammad Fahrizal Dani"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-500/20 via-slate-900 to-indigo-500/20 text-center">
                  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-5xl font-extrabold text-transparent">
                    R
                  </span>
                  <span className="mt-2 px-3 text-[11px] text-slate-400">
                    Taruh foto di public/images/profile.jpg
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Teks About Me */}
          <div className="md:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              About Me
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Muhammad Fahrizal Dani
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Saya mahasiswa Teknik Informatika di Universitas Mulawarman yang
              suka membangun sistem dari ujung ke ujung—mulai dari antarmuka
              web yang bersih dengan React, backend yang rapi menggunakan
              Django, hingga integrasi kecerdasan buatan berbasis API.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Di luar pengembangan web, saya aktif mengulik administrasi server
              Linux, perancangan topologi jaringan, serta praktik keamanan siber
              dan OSINT di lingkungan lab lokal.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="text-xs text-slate-400">Domisili</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Samarinda, Kaltim
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="text-xs text-slate-400">Fokus Utama</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Web, AI & Sec
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3 sm:col-span-1">
                <p className="text-xs text-slate-400">Ketersediaan</p>
                <p className="mt-0.5 text-sm font-semibold text-emerald-400">
                  Internship / Remote
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}