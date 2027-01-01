import ProfileCode from './ProfileCode'
import Reveal from './Reveal'

const mainStack = ['Django', 'React', 'Python', 'Gemini API', 'Linux', 'OSINT']

export default function Hero() {
  return (
    <section id="home" className="container-page scroll-mt-16 py-10 lg:py-14">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7 lg:pr-8">
          <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            <span className="block">Halo, saya Rizal.</span>
            Saya bikin aplikasi web dan ngurus servernya.
          </h1>

          <p className="mt-4 max-w-xl text-base text-body">
            Mahasiswa Informatika di Universitas Mulawarman. Sehari-hari pakai
            Django dan React, suka nyambungin AI ke aplikasi, dan ngoprek server
            Linux, jaringan, serta keamanan siber.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              Lihat projek
            </a>
            <a href="#about" className="btn btn-secondary">
              Tentang saya
            </a>
          </div>

          <p className="mt-6 flex items-start gap-3 text-sm text-muted">
            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
            Lagi cari magang, freelance, atau kerja remote. Domisili Samarinda.
          </p>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-5">
          <ProfileCode />
        </Reveal>
      </div>

      <Reveal delay={300} className="mt-10 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-baseline sm:gap-8">
        <p className="shrink-0 text-sm text-muted">Sering dipakai</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-ink">
          {mainStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
