import { useState } from 'react'
import Reveal from './Reveal'
import Skills from './Skills'
import Timeline from './Timeline'

const focusAreas = [
  { title: 'Web', detail: 'Django, React, dan integrasi AI' },
  { title: 'Server & jaringan', detail: 'Ubuntu Server dan topologi jaringan' },
  { title: 'Keamanan', detail: 'Keamanan siber dan OSINT di lab lokal' },
]

export default function About() {
  const [showMore, setShowMore] = useState(false)

  return (
    <section id="about" className="section border-y border-line bg-surface">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="mx-auto w-full max-w-xs lg:col-span-4 lg:mx-0 lg:max-w-none">
            <img
              src="/images/profile.png"
              alt="Foto profil Muhammad Fahrizal Dani"
              className="aspect-[4/5] w-full rounded-card border border-line bg-page object-cover object-top"
            />
          </Reveal>

          <Reveal delay={150} className="lg:col-span-8">
            <h2 className="heading-section">Tentang saya</h2>

            <div className="mt-4 max-w-2xl space-y-3 text-base text-body">
              <p>
                Nama lengkap saya Muhammad Fahrizal Dani, mahasiswa Informatika
                angkatan 2025. Saya senang ngerjain aplikasi dari awal sampai
                jadi: tampilannya pakai React, backend pakai Django, lalu
                disambungkan ke AI lewat API.
              </p>
              <p>
                Di luar web, saya sering ngoprek server Linux, nyusun topologi
                jaringan, dan belajar keamanan siber serta OSINT.
              </p>
            </div>

            <dl className="mt-5 border-t border-line">
              {focusAreas.map((area) => (
                <div key={area.title} className="grid gap-1 border-b border-line py-3 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-ink">{area.title}</dt>
                  <dd className="text-sm text-body sm:col-span-2">{area.detail}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              aria-expanded={showMore}
              aria-controls="about-detail"
              className="btn btn-secondary mt-5"
            >
              {showMore ? 'Tutup detail' : 'Lihat skill dan riwayat'}
            </button>
          </Reveal>
        </div>

        {/* inert: isi panel yang tertutup tidak bisa difokus lewat keyboard */}
        <div
          id="about-detail"
          inert={!showMore}
          className={`grid transition-all duration-300 ease-out ${
            showMore ? 'mt-8 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <Skills />
            <Timeline />

            <div className="mt-6 flex justify-center">
              <button type="button" onClick={() => setShowMore(false)} className="link cursor-pointer">
                Tutup detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
