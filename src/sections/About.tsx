import portrait from '../assets/images/shravan-tiwari.webp'
import { SITE } from '../data/site'
import { FILMS } from '../data/films'
import { ExternalIcon } from '../components/Icons'

const FEATURE_COUNT = FILMS.filter((f) => f.kind === 'feature').length
const SERIES_COUNT = FILMS.filter((f) => f.kind === 'series').length

const STATS = [
  { value: String(FEATURE_COUNT), label: 'Feature films' },
  { value: String(SERIES_COUNT), label: 'Television series' },
  { value: '39', label: 'Countries released' },
  { value: '10M+', label: 'YouTube views' },
]

const CHAPTERS = [
  {
    title: 'The Craft',
    body: 'Whether building dread in a quiet Georgia town or navigating the power struggles of the criminal underworld, Tiwari favors restrained, on-location storytelling over spectacle, maintaining hands-on creative control from script to final cut, including serving as cinematographer on several of his Hollywood features. Alongside his film and series work, he has also published books adapted from the screenplays of his films.',
  },
  {
    title: 'From Crime Noir to American Indie Horror',
    body: 'Tiwari made his feature debut with The Advocate (2013) and The Last Don (2014), before breaking through with the supernatural thriller 706 (2019, starring Divya Dutta and Atul Kulkarni, streamed on Netflix). He went on to direct acclaimed crime series Kamathipura / The Tattoo Murders (2021, Disney+ Hotstar / Amazon Prime Video), the theatrical gangster drama Aazam (2023, starring Jimmy Shergill), and the ZEE5 Original series Murshid (2024, starring Kay Kay Menon).',
  },
  {
    title: 'US / Hollywood Slate',
    body: 'Expanding into American independent cinema with Georgia-based SRHP Films, Tiwari wrote, directed, and edited Holy Ghost (2025, released across 39 countries), followed by Holy Father (2026, starring Oscar nominee Eric Roberts), which won Best Director at the Toronto Alternative Film Festival alongside multiple international awards. His latest features include Grace (2026) and Sundown Town (2027, featuring Michael Paré).',
  },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <div className="mb-14 max-w-3xl">
          <p className="font-title text-xs font-semibold uppercase tracking-[0.45em] text-accent-text">About</p>
          <h2 id="about-h" className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            About Shravan Tiwari
          </h2>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">{SITE.roles}</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[360px_1fr] lg:gap-20">
          {/* Portrait */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <figure className="relative mx-auto max-w-sm overflow-hidden rounded-2xl bg-surface shadow-lg ring-1 ring-black/5 dark:ring-white/10 lg:max-w-none">
              <img
                src={portrait}
                alt="Portrait of Shravan Tiwari"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-5 pb-5 pt-16 text-white">
                <p className="font-display text-xl font-semibold">{SITE.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/70">
                  {SITE.productionCompany} · Indian-American filmmaker
                </p>
              </figcaption>
            </figure>
          </aside>

          <div className="min-w-0">
            {/* Lead statement */}
            <p className="font-display text-2xl leading-snug sm:text-3xl sm:leading-snug">
              Shravan Tiwari is an Indian-American filmmaker working exclusively across two genres:{' '}
              <span className="text-accent-text">horror</span> and{' '}
              <span className="text-accent-text">gangster cinema</span>.
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-[1.75] text-muted">
              Drawing inspiration from classic suspense architects like Alfred Hitchcock and modern masters
              like David Fincher, he writes, directs, and edits his projects with a meticulous,
              atmosphere-first approach, grounding every frame in psychological tension, moral ambiguity,
              and raw realism.
            </p>

            {/* Key numbers */}
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="bg-bg px-5 py-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-semibold text-accent-text">{s.value}</dd>
                  <p aria-hidden className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>

            {/* Chapters */}
            <ol className="mt-14 space-y-10 border-l border-line pl-8 sm:pl-10">
              {CHAPTERS.map((c, i) => (
                <li key={c.title} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-brass bg-bg sm:-left-[45px]"
                  />
                  <p className="text-xs font-semibold tracking-[0.25em] text-accent-text">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-3 max-w-2xl text-[1.05rem] leading-[1.75] text-muted">{c.body}</p>
                </li>
              ))}
            </ol>

            {/* Profiles */}
            <div className="mt-14 border-t border-line pt-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Verified profiles</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={SITE.wikipediaUrl} target="_blank" rel="noreferrer noopener" className="btn-ghost">
                  Wikipedia <ExternalIcon />
                </a>
                <a href={SITE.imdbUrl} target="_blank" rel="noreferrer noopener" className="btn-ghost">
                  IMDb <ExternalIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}