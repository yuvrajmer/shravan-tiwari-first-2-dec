import { useEffect, useRef } from 'react'
import type { Film } from '../data/films'
import { PosterFallback } from './FilmCard'
import { CloseIcon, ExternalIcon, PlayIcon } from './Icons'
import PlatformLogo from './PlatformLogo'

interface Props {
  film: Film | null
  onClose: () => void
}

export default function FilmModal({ film, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!film) return
    returnFocus.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      returnFocus.current?.focus()
    }
  }, [film, onClose])

  if (!film) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="film-title"
        className="relative grid max-h-[92vh] w-full max-w-4xl animate-pop overflow-y-auto rounded-t-2xl border border-line bg-bg sm:rounded-2xl md:grid-cols-[320px_1fr]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-bg/90 text-ink ring-1 ring-line hover:ring-ink/50"
        >
          <CloseIcon />
        </button>

        <div className="aspect-[2/3] max-h-[60vh] w-full bg-surface md:max-h-none">
          {film.poster ? (
            <img src={film.poster} alt={`${film.title} poster`} className="h-full w-full object-cover" />
          ) : (
            <PosterFallback film={film} />
          )}
        </div>

        <div className="p-6 sm:p-9">
          <p className="text-sm text-accent-text">
            {film.year} · {film.genre}
          </p>
          <h2 id="film-title" className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            {film.title}
          </h2>

          <p className="mt-5 max-w-prose leading-relaxed text-ink/90">{film.synopsis}</p>

          <dl className="mt-7 grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Credits</dt>
              <dd className="mt-1 font-medium">{film.credits}</dd>
            </div>
            {film.starring && (
              <div>
                <dt className="text-muted">{film.castLabel ?? 'Starring'}</dt>
                <dd className="mt-1 font-medium">{film.starring.join(', ')}</dd>
              </div>
            )}
            {film.note && (
              <div className="sm:col-span-2">
                <dt className="text-muted">Highlights</dt>
                <dd className="mt-1 font-medium">{film.highlight ?? film.note}</dd>
              </div>
            )}
            {film.platforms && (
              <div className="sm:col-span-2">
                <dt className="text-muted">Available on</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {film.platforms.map((id) => (
                    <PlatformLogo key={id} id={id} size="sm" />
                  ))}
                </dd>
              </div>
            )}
          </dl>

          {film.links && (
            <div className="mt-7 flex flex-wrap gap-3">
              {film.links.map((l, i) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={i === 0 && l.label.toLowerCase().includes('trailer') ? 'btn-primary' : 'btn-ghost'}
                >
                  {l.label.toLowerCase().includes('trailer') ? <PlayIcon width={14} height={14} /> : null}
                  {l.label}
                  {!l.label.toLowerCase().includes('trailer') && <ExternalIcon />}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}