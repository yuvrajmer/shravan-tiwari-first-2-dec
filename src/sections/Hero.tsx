import portrait from '../assets/images/shravan-tiwari.webp'
import wikipediaLogo from '../assets/images/Wikipedia_logo.webp'
import imdbLogo from '../assets/images/imdb-logo.webp'
import { bySlug, type Film } from '../data/films'
import { SITE } from '../data/site'
import { LaurelIcon } from '../components/Icons'


interface Props {
  onOpen: (film: Film) => void
}

const KNOWN_FOR = [
  { slug: 'holy-father', tone: 'text-gold' },
  { slug: 'holy-ghost', tone: 'text-silver' },
  { slug: 'murshid', tone: 'text-gold' },
  { slug: 'aazam', tone: 'text-silver' },
]

/**
 * Hero (always rendered with the dark palette via the `dark` class on the section, so the
 * studio-grey portrait background blends seamlessly in both site themes): portrait + intro + "Known for" strip, all inside one viewport on desktop
 * (100svh minus the 4rem sticky header). On small screens it flows normally.
 */
export default function Hero({ onOpen }: Props) {
  return (
    <section
      id="home"
      className="dark relative overflow-hidden bg-bg text-ink lg:flex lg:h-[calc(100svh-4rem)] lg:min-h-[600px] lg:flex-col"
    >
      {/* soft gold light behind the portrait  */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-[34rem] w-[34rem] translate-x-1/4 dark:block"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--gold-b) / .22), transparent)' }}
      />

      {/* Full-height portrait: fills the right side of the hero, fades into the page */}
      <div className="animate-rise relative mx-auto aspect-[4/5] w-full max-w-md [animation-delay:120ms] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:aspect-auto lg:w-[58%] lg:max-w-none">
        <img
          src={portrait}
          alt="Portrait of Shravan Tiwari"
          width={1000}
          height={1000}
          fetchPriority="high"
          className="hero-photo-mask h-full w-full object-cover object-[50%_14%]"
        />
      </div>

      {/* Main row: intro + portrait */}
      <div className="container-page relative grid flex-1 items-center gap-8 pb-8 pt-6 lg:min-h-0 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[minmax(0,1fr)] lg:gap-14 lg:py-6">
        <div className="animate-rise">
          <p className="font-title text-xs font-semibold uppercase tracking-[0.45em] text-accent-text">
            {SITE.roles}
          </p>
          <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.95] sm:text-7xl lg:text-[5.25rem]">
            {SITE.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">“{SITE.tagline}”</p>

          {/* Award */}
          <div className="mt-8 flex items-center gap-3 text-brass">
            <LaurelIcon />
            <div>
              <p className="font-title text-[10px] font-semibold uppercase tracking-[0.35em] text-muted">
                Award winner
              </p>
              <p className="font-title text-xl font-semibold uppercase tracking-[0.12em] text-ink">
                Best Director
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Toronto Alternative Film Festival
              </p>
            </div>
            <LaurelIcon flip />
          </div>
        </div>
      </div>

      {/* Known for strip */}
      <div className="container-page relative pb-6 pt-2 lg:pb-5">
        <div className="flex items-center gap-6">
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-brass/50" />
          <h2 className="font-title text-xs font-semibold uppercase tracking-[0.55em] text-accent-text">
            Known for
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-brass/50" />
        </div>

        <div className="mt-4 grid items-center gap-4 lg:grid-cols-[1fr_auto] lg:gap-6">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {KNOWN_FOR.map((k) => {
              const film = bySlug(k.slug)!
              return (
                <li key={k.slug}>
                  <button
                    type="button"
                    onClick={() => onOpen(film)}
                    aria-label={`${film.title} — view details`}
                    className="group relative flex w-full items-center gap-3.5 overflow-hidden rounded-xl border border-line bg-surface/70 p-2.5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brass/70 hover:bg-surface hover:shadow-[0_10px_30px_-12px_rgb(var(--brass)/0.55)]"
                  >
                    {/* gold accent line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/70 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
                    />
                    {film.poster && (
                      <img
                        src={film.poster}
                        alt=""
                        width={56}
                        height={84}
                        className="h-[4.75rem] w-[3.2rem] shrink-0 rounded-md border border-line object-cover shadow-md transition-transform duration-300 group-hover:scale-105 lg:h-[5.25rem] lg:w-[3.5rem]"
                      />
                    )}
                    <span className="min-w-0">
                      <span
                        className={`block font-title text-lg font-semibold uppercase leading-[1.1] tracking-wide lg:whitespace-nowrap lg:text-[1.05rem] xl:text-[1.1rem] ${k.tone}`}
                      >
                        {film.title}
                      </span>
                      <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                        {film.year}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex flex-wrap items-center gap-3 border-line lg:w-[9.5rem] lg:flex-col lg:items-stretch lg:gap-2.5 lg:border-l lg:pl-6">
            <a
              href={SITE.wikipediaUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink/60"
            >
              <img src={wikipediaLogo} alt="" width={20} height={20} className="h-5 w-auto shrink-0 object-contain" />
              Wikipedia
            </a>
            <a
              href={SITE.imdbUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink/60"
            >
              <img src={imdbLogo} alt="" width={36} height={18} className="h-[18px] w-auto shrink-0 object-contain" />
              Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}