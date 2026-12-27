import Reveal from './Reveal'

const skillGroups = [
  {
    title: 'Bahasa Pemrograman',
    items: ['Python', 'JavaScript', 'Go', 'C++', 'HTML & CSS'],
  },
  {
    title: 'Web & AI',
    items: ['Django', 'React', 'Vite', 'Tailwind CSS', 'Gemini API'],
  },
  {
    title: 'Infrastruktur & Security',
    items: ['Ubuntu Server', 'Networking (OSPF/VLAN)', 'UFW & Linux Sec', 'OSINT', 'Git & GitHub'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-12">
      <Reveal>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Tech Stack & Keahlian
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Teknologi dan alat yang rutin saya gunakan dalam membangun projek.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.title} delay={idx * 100}>
            <div className="h-full rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 backdrop-blur-sm transition hover:border-sky-400/40">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}