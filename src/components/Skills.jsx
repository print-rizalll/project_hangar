const skillGroups = [
  {
    title: 'Bahasa pemrograman',
    items: ['Python', 'JavaScript', 'Go', 'C++', 'HTML & CSS', 'SQL'],
  },
  {
    title: 'Web & AI',
    items: ['Django', 'React', 'Vite', 'Tailwind CSS', 'Gemini API', 'REST API'],
  },
  {
    title: 'Server & keamanan',
    items: ['Ubuntu Server', 'Networking', 'UFW & AppArmor', 'OSINT', 'Linux CLI', 'Git & GitHub'],
  },
]

export default function Skills() {
  return (
    <div id="skills" className="border-t border-line pt-8">
      <h3 className="text-lg font-semibold text-ink">Skill dan tools</h3>

      <div className="mt-4 grid gap-8 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h4 className="border-b border-line-strong pb-2 text-sm font-medium text-ink">
              {group.title}
            </h4>
            <ul>
              {group.items.map((skill) => (
                <li key={skill} className="border-b border-line py-2 text-sm text-body">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
