import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { FILMS, mainGenre, type Film } from '../data/films'
import FilmCard from '../components/FilmCard'
import { ArrowIcon, ChevronDownIcon, CloseIcon, SearchIcon } from '../components/Icons'
import type { FilmsFilter } from '../hooks/useRoute'

interface Props {
  filter: FilmsFilter
  onFilterChange: (f: FilmsFilter) => void
  onOpen: (film: Film) => void
}

type Sort = 'newest' | 'oldest' | 'az'

const SORTS: { id: Sort; label: string }[] = [
  { id: 'newest', label: 'Newest first' },
  { id: 'oldest', label: 'Oldest first' },
  { id: 'az', label: 'Title A–Z' },
]
const FORMATS: { id: FilmsFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'feature', label: 'Feature Films' },
  { id: 'series', label: 'Television Series' },
]

const GRID = 'grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14'
const SELECT =
  'h-11 w-full cursor-pointer appearance-none rounded-full border border-line bg-bg/60 pl-4 pr-10 text-sm font-medium text-ink focus:border-accent-text'
const NO_SCROLLBAR = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'

export default function FilmsPage({ filter, onFilterChange, onOpen }: Props) {
  const [genre, setGenre] = useState('all')
  const [sort, setSort] = useState<Sort>('newest')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const prev = document.title
    document.title = 'Films & Series — Shravan Tiwari'
    return () => {
      document.title = prev
    }
  }, [])

  const counts = useMemo(
    () => ({
      all: FILMS.length,
      feature: FILMS.filter((f) => f.kind === 'feature').length,
      series: FILMS.filter((f) => f.kind === 'series').length,
    }),
    [],
  )

  const inFormat = useMemo(() => FILMS.filter((f) => filter === 'all' || f.kind === filter), [filter])

  // Genre chips show how many titles each has inside the chosen format.
  const genres = useMemo(() => {
    const map = new Map<string, number>()
    inFormat.forEach((f) => map.set(mainGenre(f), (map.get(mainGenre(f)) ?? 0) + 1))
    return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [inFormat])
  const genreValue = genres.some(([g]) => g === genre) ? genre : 'all'

  const q = query.trim()
  const results = useMemo(() => {
    const needle = q.toLowerCase()
    return inFormat
      .filter((f) => genreValue === 'all' || mainGenre(f) === genreValue)
      .filter(
        (f) => !needle || `${f.title} ${f.genre} ${(f.starring ?? []).join(' ')}`.toLowerCase().includes(needle),
      )
      .sort((a, b) =>
        sort === 'az' ? a.title.localeCompare(b.title) : sort === 'oldest' ? a.year - b.year : b.year - a.year,
      )
  }, [inFormat, genreValue, q, sort])

  const applied: { key: string; label: string; clear: () => void }[] = []
  if (filter !== 'all')
    applied.push({
      key: 'format',
      label: FORMATS.find((x) => x.id === filter)!.label,
      clear: () => onFilterChange('all'),
    })
  if (genreValue !== 'all') applied.push({ key: 'genre', label: genreValue, clear: () => setGenre('all') })
  if (q) applied.push({ key: 'q', label: `“${q}”`, clear: () => setQuery('') })

  const reset = () => {
    onFilterChange('all')
    setGenre('all')
    setQuery('')
  }

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section aria-labelledby="all-films-h" className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-[0.14] blur-3xl"
          style={{ background: 'radial-gradient(circle, rgb(var(--brass)), transparent 70%)' }}
        />
        <div className="container-page relative py-12 sm:py-16 lg:py-20">
          <a href="#home" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink">
            <ArrowIcon className="rotate-180" /> Back to home
          </a>
          <p className="mt-10 font-title text-xs font-semibold uppercase tracking-[0.45em] text-accent-text">
            Filmography
          </p>
          <h1 id="all-films-h" className="mt-3 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Films <span className="text-gold">&amp;</span> Series
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            The complete body of work: supernatural thrillers, crime noir and gangster cinema, from independent
            features to streaming originals.
          </p>
        </div>
      </section>

      {/* ───────── Catalogue ───────── */}
      <section aria-label="Catalogue" className="py-10 sm:py-14">
        <div className="container-page">
          {/* Filter panel */}
          <div className="rounded-2xl border border-line bg-surface/60 p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              {/* Format */}
              <div
                role="group"
                aria-label="Format"
                className={`inline-flex max-w-full self-start overflow-x-auto rounded-full border border-line bg-bg/60 p-1 ${NO_SCROLLBAR}`}
              >
                {FORMATS.map((t) => {
                  const on = filter === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => onFilterChange(t.id)}
                      className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${
                        on ? 'bg-accent text-on-accent shadow-sm' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {t.label} <span className={`ml-1 text-xs ${on ? 'opacity-70' : 'opacity-60'}`}>{counts[t.id]}</span>
                    </button>
                  )
                })}
              </div>

            </div>

            <div className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-[1fr_16rem_11rem]">
              {/* Search */}
              <label className="relative block sm:col-span-2 lg:col-span-1">
                <span className="sr-only">Search by title or cast</span>
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  inputMode="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
                  placeholder="Search title or cast"
                  className="h-11 w-full rounded-full border border-line bg-bg/60 pl-11 pr-10 text-sm text-ink placeholder:text-muted focus:border-accent-text"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-line/60 hover:text-ink"
                  >
                    <CloseIcon width={14} height={14} />
                  </button>
                )}
              </label>

              {/* Genre dropdown */}
              <label className="relative block">
                <span className="sr-only">Genre</span>
                <select
                  value={genreValue}
                  onChange={(e) => setGenre(e.target.value)}
                  className={SELECT}
                >
                  <option value="all">All genres ({inFormat.length})</option>
                  {genres.map(([g, n]) => (
                    <option key={g} value={g}>
                      {g} ({n})
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
              </label>

              {/* Sort */}
              <label className="relative block">
                <span className="sr-only">Sort by</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={SELECT}>
                  {SORTS.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
              </label>
            </div>
          </div>

          {/* Result bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-ink">{results.length}</span> of {counts.all} titles
            </p>
            {applied.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {applied.map((a) => (
                  <button
                    key={a.key}
                    type="button"
                    onClick={a.clear}
                    aria-label={`Remove filter ${a.label}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brass/50 bg-brass/10 py-1 pl-3 pr-2 text-xs font-semibold text-accent-text transition-colors hover:bg-brass/20"
                  >
                    {a.label} <CloseIcon width={12} height={12} />
                  </button>
                ))}
                <button type="button" onClick={reset} className="ml-1 text-xs font-semibold text-muted underline underline-offset-4 hover:text-ink">
                  Clear all
                </button>
              </div>
            )}
          </div>

          {/* Grid */}
          {results.length ? (
            <div key={`${filter}|${genreValue}|${sort}|${q}`} className={`mt-8 ${GRID}`}>
              {results.map((f, i) => (
                <div key={f.slug} className="animate-rise" style={{ animationDelay: `${Math.min(i, 7) * 50}ms` } as CSSProperties}>
                  <FilmCard film={f} onOpen={onOpen} />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
              <SearchIcon width={32} height={32} className="mx-auto text-muted" />
              <p className="mt-4 font-display text-2xl font-semibold">No titles match</p>
              <p className="mt-2 text-muted">Try another genre or a different search term.</p>
              <button type="button" onClick={reset} className="btn-primary mt-6">
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
