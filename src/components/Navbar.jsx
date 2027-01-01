import { useState } from 'react'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { GITHUB_URL, LINKEDIN_URL } from '../data/links'
import { useActiveSection } from '../hooks'

const navLinks = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Projek', href: '#projects' },
]

const sectionIds = ['home', 'about', 'projects', 'contact']

const socials = [
  { label: 'GitHub', href: GITHUB_URL, Icon: GitHubIcon },
  { label: 'LinkedIn', href: LINKEDIN_URL, Icon: LinkedInIcon },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
          <img src="favicon.svg" alt="" className="h-7 w-7" />
          <span className="text-base font-semibold text-ink">Hangar.portofolio</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.href === `#${activeId}` ? 'location' : undefined}
              className="border-b-2 border-transparent py-1 text-sm text-body transition-colors hover:text-ink aria-[current]:border-accent aria-[current]:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="p-2 text-muted transition-colors hover:text-ink"
            >
              <Icon />
            </a>
          ))}
          <a
            href="#contact"
            aria-current={activeId === 'contact' ? 'location' : undefined}
            className="btn btn-secondary h-9 px-4 aria-[current]:border-accent aria-[current]:text-accent"
          >
            Kontak
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          className="-mr-2 cursor-pointer rounded-control p-2 text-ink md:hidden"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path
              strokeLinecap="round"
              d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'}
            />
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-line bg-page md:hidden">
          <div className="container-page flex flex-col py-2">
            {[...navLinks, { label: 'Kontak', href: '#contact' }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-line py-3 text-base text-body"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-6 py-4">
              {socials.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="link">
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
