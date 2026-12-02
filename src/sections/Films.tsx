import type { CSSProperties } from 'react'
import { FILMS, HOME_FEATURE_SLUGS, HOME_SERIES_SLUGS, bySlug, type Film } from '../data/films'
import FilmCard from '../components/FilmCard'
import SectionHeading from '../components/SectionHeading'
import { ArrowIcon } from '../components/Icons'

const pick = (slugs: string[]) => slugs.map(bySlug).filter((f): f is Film => Boolean(f))

function GroupHeader({ title, count, href }: { title: string; count: number; href: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-3">
      <h3 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h3>
      <a
        href={href}
        className="link-quiet inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold"
      >
        Show all {count} <ArrowIcon />
      </a>
    </div>
  )
}

export default function Films({ onOpen }: { onOpen: (film: Film) => void }) {
  const features = pick(HOME_FEATURE_SLUGS)
  const series = pick(HOME_SERIES_SLUGS)
  const featureTotal = FILMS.filter((f) => f.kind === 'feature').length
  const seriesTotal = FILMS.filter((f) => f.kind === 'series').length

  return (
    <section id="films" aria-labelledby="films-h" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-title text-xs font-semibold uppercase tracking-[0.45em] text-accent-text">Filmography</p>
            <SectionHeading
              id="films-h"
              title="Films & Series"
              intro="Feature films and series across horror, crime noir, and gangster cinema. Select a title for credits, cast, and trailers."
              className="mt-2"
            />
          </div>
          <a href="#/films" className="btn-ghost">
            Show all movies <ArrowIcon />
          </a>
        </div>

        <div>
          <GroupHeader title="Feature Films" count={featureTotal} href="#/films/feature" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {features.map((f, i) => (
              <div key={f.slug} className="animate-rise" style={{ animationDelay: `${i * 60}ms` } as CSSProperties}>
                <FilmCard film={f} onOpen={onOpen} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <GroupHeader title="Television Series" count={seriesTotal} href="#/films/series" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {series.map((f, i) => (
              <div key={f.slug} className="animate-rise" style={{ animationDelay: `${i * 60}ms` } as CSSProperties}>
                <FilmCard film={f} onOpen={onOpen} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
