import { useState } from 'react'
import { educationList, experienceList } from '../data/timeline'

export default function Timeline() {
  const [activeTab, setActiveTab] = useState('education')
  const items = activeTab === 'education' ? educationList : experienceList

  return (
    <div id="timeline" className="border-t border-slate-800/80 pt-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Journey
          </span>
          <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Pendidikan & Pengalaman
          </h3>
        </div>

        <div className="inline-flex w-fit rounded-xl border border-slate-800 bg-slate-950/80 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('education')}
            className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeTab === 'education'
                ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/30'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Pendidikan
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('experience')}
            className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeTab === 'experience'
                ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/30'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Pengalaman
          </button>
        </div>
      </div>

      <div className="relative mt-7 border-l border-slate-800 pl-6 sm:pl-7">
        {items.map((item) => (
          <div
            key={`${activeTab}-${item.title}`}
            className="relative mb-4 last:mb-0"
          >
            <span className="absolute -left-[31px] top-4 flex h-3 w-3 items-center justify-center rounded-full border-2 border-sky-400 bg-slate-950 sm:-left-[35px]" />

            <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4 transition duration-300 hover:border-sky-400/40 hover:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <span className="rounded-md bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-400">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-slate-300 sm:text-sm">
                {item.subtitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}