import { useState } from 'react'
import Reveal from './Reveal'
import { projects } from '../data/projects'

const categories = ['Semua', 'Web', 'AI', 'Tools']

function ProjectThumbnail({ src, title, category }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
      {!imgError && src ? (
        <img
          src={src}
          alt={`Preview ${title}`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-sky-950/40 to-indigo-950/40 p-4 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-sky-400/80">
            {category} Project
          </span>
          <span className="mt-1 text-xs text-slate-500">
            {src || 'Tambahkan thumbnail'}
          </span>
        </div>
      )}

      <span className="absolute left-3 top-3 rounded-full border border-sky-400/30 bg-slate-950/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-sky-400 backdrop-blur-sm">
        {category}
      </span>
    </div>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Semua')

  const filteredProjects =
    activeCategory === 'Semua'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Projek Pilihan
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Beberapa eksplorasi dan aplikasi mandiri yang sudah saya bangun.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                    : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 90}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/60 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-xl hover:shadow-sky-500/10">
              <div>
                <ProjectThumbnail
                  src={project.image}
                  title={project.title}
                  category={project.category}
                />

                <div className="p-5 pb-0">
                  <h3 className="text-lg font-bold leading-snug text-white transition group-hover:text-sky-300">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-700/60 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-5">
                <div className="border-t border-slate-800/80 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-sky-400 hover:bg-sky-500 hover:text-slate-950"
                  >
                    <span className="flex items-center gap-2">
                      <svg
                        className="h-4 w-4 fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      GitHub
                    </span>
                    <span className="transition group-hover:translate-x-0.5">→</span>
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}