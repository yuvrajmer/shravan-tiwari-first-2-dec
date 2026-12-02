import { ArrowIcon, LaurelIcon } from '../components/Icons'
import PlatformLogo from '../components/PlatformLogo'
import PressCoverage from '../components/PressCoverage'
import { PLATFORMS } from '../data/Platforms'

/** Lead honour, shown as the hero card. */
const FEATURED = {
  title: 'Best Director',
  detail: 'Toronto Alternative Film Festival, for Holy Father (2026), alongside multiple international awards.',
}

const RECOGNITION = [
  {
    kicker: 'Festival',
    title: 'Showcased at Cannes 2026',
    detail: 'Sundown Town, shot on location in the United States and slated for release in 2027.',
  },
  {
    kicker: 'Global release',
    title: 'Released in 39 countries',
    detail: 'Holy Ghost (2025), now streaming on Amazon Prime Video, Tubi, and Apple TV.',
  },
  {
    kicker: 'Audience',
    title: 'Over 10 million views',
    detail: 'Aazam (2023), the theatrical gangster drama starring Jimmy Shergill, on YouTube.',
  },
]

export default function Press() {
  return (
    <section id="press" aria-labelledby="press-h" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <div className="mb-14 max-w-3xl">
          <p className="font-title text-xs font-semibold uppercase tracking-[0.45em] text-accent-text">Press</p>
          <h2 id="press-h" className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Press &amp; recognition
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Awards, festival selections, press coverage, and streaming releases across Shravan Tiwari’s film and series work.
          </p>
        </div>

        {/* Lead honour */}
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/60 px-6 py-12 text-center sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_0%,rgb(var(--brass)/0.14),transparent_70%)]"
          />
          <div className="relative flex items-center justify-center gap-4 text-brass sm:gap-8">
            <LaurelIcon width={44} height={88} className="hidden sm:block" />
            <div>
              <p className="font-title text-[10px] font-semibold uppercase tracking-[0.4em] text-muted">
                Award winner
              </p>
              <h3 className="mt-3 font-title text-3xl font-semibold uppercase tracking-[0.1em] text-ink sm:text-5xl">
                {FEATURED.title}
              </h3>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">{FEATURED.detail}</p>
            </div>
            <LaurelIcon width={44} height={88} flip className="hidden sm:block" />
          </div>
        </div>

        {/* Highlights */}
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {RECOGNITION.map((r) => (
            <li key={r.title} className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-text">{r.kicker}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-snug">{r.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{r.detail}</p>
            </li>
          ))}
        </ul>

        <PressCoverage />

        {/* Where to watch */}
        <div className="mt-16 flex items-center gap-4">
          <h3 className="font-title text-xs font-semibold uppercase tracking-[0.4em] text-accent-text">
            Where to watch
          </h3>
          <span aria-hidden className="h-px flex-1 bg-line" />
        </div>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {Object.keys(PLATFORMS).map((id) => (
            <li key={id}>
              <PlatformLogo id={id} />
            </li>
          ))}
        </ul>

        {/* Press enquiries */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
          <div>
            <h3 className="font-display text-xl font-semibold">Press enquiries</h3>
            <p className="mt-1 text-muted">For interviews, screeners, or high-resolution stills.</p>
          </div>
          <a href="#contact" className="btn-primary">
            Get in touch <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}