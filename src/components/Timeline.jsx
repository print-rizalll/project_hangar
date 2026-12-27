import { useState } from 'react'
import Reveal from './Reveal'
import { educationList, experienceList } from '../data/timeline'

export default function Timeline() {
  const [activeTab, setActiveTab] = useState('education')
  const items = activeTab === 'education' ? educationList : experienceList

  return (
    <section id="timeline" className="mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Pendidikan & Pengalaman
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Jejak akademik dan aktivitas yang membentuk fondasi teknis saya.
            </p>
          </div>

          <div className="inline-flex w-fit rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('education')}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === 'education'
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Pendidikan
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('experience')}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === 'experience'
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Pengalaman
            </button>
          </div>
        </div>
      </Reveal>

      <div className="relative mt-10 border-l border-slate-800 pl-6 sm:pl-8">
        {items.map((item, index) => (
          <Reveal key={`${activeTab}-${item.title}`} delay={index * 80}>
            <div className="relative mb-8 last:mb-0">
              {/* Titik Timeline */}
              <span className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sky-400 bg-slate-950 sm:-left-[39px]" />

              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 backdrop-blur-sm transition hover:border-sky-400/40">
                <span className="inline-block rounded-md bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs font-medium text-sky-400">
                  {item.period}
                </span>
                <h3 className="mt-2.5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-slate-300">
                  {item.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}