import { useState } from 'react'
import { educationList, experienceList } from '../data/timeline'

const tabs = [
  { id: 'education', label: 'Pendidikan', items: educationList },
  { id: 'experience', label: 'Pengalaman', items: experienceList },
]

export default function Timeline() {
  const [activeTab, setActiveTab] = useState('education')
  const { items } = tabs.find((tab) => tab.id === activeTab)

  return (
    <div id="timeline" className="mt-8">
      <h3 className="text-lg font-semibold text-ink">Riwayat</h3>

      <div className="mt-2 flex gap-6 border-b border-line">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            aria-pressed={activeTab === tab.id}
            className={`-mb-px cursor-pointer border-b-2 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <ol>
        {items.map((item) => (
          <li key={`${activeTab}-${item.title}`} className="grid gap-1 border-b border-line py-4 md:grid-cols-12 md:gap-8">
            <p className="text-sm text-muted md:col-span-3">{item.period}</p>
            <div className="md:col-span-9">
              <h4 className="text-base font-semibold text-ink">{item.title}</h4>
              <p className="text-sm text-accent">{item.subtitle}</p>
              <p className="mt-1 max-w-2xl text-sm text-body">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
