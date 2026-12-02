import type { Film } from '../data/films'
import { ArrowIcon } from './Icons'
import PlatformLogo from './PlatformLogo'

/** Cinematic placeholder for titles without a poster (cards, modal, Selected Works). */
export function PosterFallback({ film }: { film: Film }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1a1a1a] to-black p-6 text-center text-[#f0f0f0]">
      <span className="break-words font-display text-2xl font-semibold leading-[1.1] sm:text-3xl">{film.title}</span>
      <span className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#a0a0a0]">
        {film.genre.split(' · ')[0]}
      </span>
    </div>
  )
}

interface Props {
  film: Film
  onOpen: (film: Film) => void
  /** Optional overrides. */
  genre?: string
  blurb?: string
}

export default function FilmCard({ film, onOpen, genre, blurb }: Props) {
  const note = blurb ?? film.note
  return (
    <button
      type="button"
      onClick={() => onOpen(film)}
      aria-label={`${film.title} (${film.year}) — view details`}
      className="group flex h-full w-full flex-col text-left"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-surface shadow-sm ring-1 ring-black/5 dark:ring-white/10">
        {film.poster ? (
          <img
            src={film.poster}
            alt={`${film.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <PosterFallback film={film} />
        )}

        {film.kind === 'series' && (
          <span className="absolute left-3 top-3 rounded bg-black/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
            Series
          </span>
        )}

        {/* Soft hover scrim with a quiet call to action (hidden on touch devices) */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100 group-focus-visible:bg-black/40 group-focus-visible:opacity-100 [@media(hover:none)]:hidden">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-black">
            View details <ArrowIcon width={14} height={14} />
          </span>
        </div>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <h3 className="font-display text-lg font-semibold leading-snug">{film.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {film.year} · {genre ?? film.genre.split(' · ')[0]}
        </p>
        {note && <p className="mt-2 text-[13px] leading-snug text-muted/90">{note}</p>}
        {film.platforms && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5" role="list" aria-label="Available on">
            {film.platforms.map((id) => (
              <span key={id} role="listitem">
                <PlatformLogo id={id} size="sm" />
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  )
}