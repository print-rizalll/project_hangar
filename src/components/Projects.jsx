import { useState } from 'react'
import { GitHubIcon } from './Icons'
import Reveal from './Reveal'
import { projects } from '../data/projects'

const categories = ['Semua', 'Web', 'AI', 'Tools']

function ProjectThumbnail({ src, title }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="aspect-[2/1] w-full overflow-hidden rounded-card border border-line bg-surface">
      {!imgError && src ? (
        <img
          src={src}
          alt={`Tampilan ${title}`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-muted">
          Gambar belum ada
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, featured = false }) {
  return (
    <article
      className={`group h-full ${
        featured ? 'grid gap-4 lg:grid-cols-12 lg:items-center lg:gap-8' : 'flex flex-col'
      }`}
    >
      <div className={featured ? 'lg:col-span-7' : ''}>
        <ProjectThumbnail src={project.image} title={project.title} />
      </div>

      <div className={`flex flex-col items-start ${featured ? 'lg:col-span-5' : 'mt-4 flex-1'}`}>
        <h3 className={`font-semibold text-ink ${featured ? 'text-xl' : 'text-lg'}`}>
          {project.title}
        </h3>
        <p className={`mt-2 text-body ${featured ? 'text-base' : 'text-sm'}`}>
          {project.description}
        </p>
        <p className="mt-3 mb-3 text-xs text-muted">{project.tech.join(', ')}</p>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="link mt-auto inline-flex items-center gap-2"
        >
          <GitHubIcon />
          Lihat kode
          <span className="sr-only">{project.title}</span>
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Semua')

  const filteredProjects =
    activeCategory === 'Semua'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  const [featured, ...others] = filteredProjects

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="heading-section">Projek</h2>
            <p className="mt-1 text-base text-body">Beberapa aplikasi yang sudah saya kerjakan.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`btn h-9 px-4 ${
                  activeCategory === category
                    ? 'border-accent bg-accent text-page'
                    : 'border-line text-body hover:border-line-strong hover:text-ink'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        {!featured && (
          <p className="mt-6 rounded-card border border-line p-8 text-center text-sm text-muted">
            Belum ada projek di kategori ini.
          </p>
        )}

        {featured && (
          <Reveal key={`${activeCategory}-${featured.id}`} className="mt-6">
            <ProjectCard project={featured} featured />
          </Reveal>
        )}

        {others.length > 0 && (
          <div className="mt-8 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            {others.map((project, index) => (
              <Reveal key={`${activeCategory}-${project.id}`} delay={index * 120}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
