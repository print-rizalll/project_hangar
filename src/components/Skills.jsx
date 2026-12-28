const skillGroups = [
  {
    code: '01',
    title: 'Bahasa Pemrograman',
    accent: 'text-sky-400 bg-sky-400',
    items: ['Python', 'JavaScript', 'Go', 'C++', 'HTML & CSS', 'SQL'],
  },
  {
    code: '02',
    title: 'Web & AI',
    accent: 'text-cyan-400 bg-cyan-400',
    items: ['Django', 'React', 'Vite', 'Tailwind CSS', 'Gemini API', 'REST API'],
  },
  {
    code: '03',
    title: 'Infra & Security',
    accent: 'text-indigo-400 bg-indigo-400',
    items: [
      'Ubuntu Server',
      'Networking',
      'UFW & AppArmor',
      'OSINT',
      'Linux CLI',
      'Git & GitHub',
    ],
  },
]

export default function Skills() {
  return (
    <div id="skills">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Stack & Capabilities
          </span>
          <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Tech Stack & Keahlian
          </h3>
        </div>
        <span className="rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1 font-mono text-[11px] text-slate-400">
          18 Core Tools
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-950/70 p-4 transition duration-300 hover:border-sky-400/40"
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                {group.title}
              </h4>
              <span className="font-mono text-[11px] text-slate-500">
                /{group.code}
              </span>
            </div>

            {/* Grid 2 kolom penuh agar tidak ada space kosong */}
            <div className="grid flex-1 grid-cols-2 gap-2">
              {group.items.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/40 hover:bg-slate-800/90 hover:text-white"
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${group.accent.split(' ')[1]}`}
                  />
                  <span className="truncate">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}