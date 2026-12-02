import { useEffect, useMemo, useState } from 'react'
import { PRESS, PRESS_KINDS, type PressItem, type PressKind } from '../data/Press'
import { ArrowIcon, ChevronDownIcon, CloseIcon, SearchIcon } from '../components/Icons'

type Kind = 'all' | PressKind
type Sort = 'newest' | 'oldest' | 'outlet'

/** Articles revealed per "Show more" click. */
const PAGE_SIZE = 9

const SORTS: { id: Sort; label: string }[] = [
  { id: 'newest', label: 'Newest first' },
  { id: 'oldest', label: 'Oldest first' },
  { id: 'outlet', label: 'Outlet A–Z' },
]
const kindLabel = (k: Kind) => (k === 'all' ? 'All' : k === 'News' ? 'News' : `${k}s`)

const SELECT =
  'h-11 w-full cursor-pointer appearance-none rounded-full border border-line bg-bg/60 pl-4 pr-10 text-sm font-medium text-ink focus:border-accent-text'
const NO_SCROLLBAR = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'

function Article({ p }: { p: PressItem }) {
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 transition-all duration-300 hover:-translate-y-1 hover:border-brass/70"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={p.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          {p.kind}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-text">
          {p.outlet}
          {p.date && <span className="text-muted"> · {p.date}</span>}
        </p>
        <h3 className="mt-2 line-clamp-3 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-accent-text">
          {p.title}
        </h3>
        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-accent-text">
          Read article <ArrowIcon className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  )
}

export default function NewsPage() {
  const [kind, setKind] = useState<Kind>('all')
  const [outlet, setOutlet] = useState('all')
  const [sort, setSort] = useState<Sort>('newest')
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState({ key: '', n: PAGE_SIZE })

  useEffect(() => {
    const prev = document.title
    document.title = 'News & Coverage — Shravan Tiwari'
    return () => {
      document.title = prev
    }
  }, [])

  const kinds = useMemo(
    () =>
      (['all', ...PRESS_KINDS] as Kind[])
        .map((k) => ({ k, n: k === 'all' ? PRESS.length : PRESS.filter((p) => p.kind === k).length }))
        .filter(({ n }) => n > 0),
    [],
  )

  const inKind = useMemo(() => PRESS.filter((p) => kind === 'all' || p.kind === kind), [kind])
  const outlets = useMemo(() => {
    const map = new Map<string, number>()
    inKind.forEach((p) => map.set(p.outlet, (map.get(p.outlet) ?? 0) + 1))
    return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [inKind])
  const outletValue = outlets.some(([o]) => o === outlet) ? outlet : 'all'

  const q = query.trim()
  const results = useMemo(() => {
    const needle = q.toLowerCase()
    const list = inKind
      .filter((p) => outletValue === 'all' || p.outlet === outletValue)
      .filter((p) => !needle || `${p.title} ${p.outlet}`.toLowerCase().includes(needle))
    // PRESS is kept newest-first, so the file order is the date order.
    if (sort === 'oldest') list.reverse()
    if (sort === 'outlet') list.sort((a, b) => a.outlet.localeCompare(b.outlet))
    return list
  }, [inKind, outletValue, q, sort])

  const filterKey = `${kind}|${outletValue}|${q}|${sort}`
  const limit = shown.key === filterKey ? shown.n : PAGE_SIZE
  const visible = results.slice(0, limit)
  const remaining = results.length - visible.length

  const applied: { key: string; label: string; clear: () => void }[] = []
  if (kind !== 'all') applied.push({ key: 'kind', label: kindLabel(kind), clear: () => setKind('all') })
  if (outletValue !== 'all') applied.push({ key: 'outlet', label: outletValue, clear: () => setOutlet('all') })
  if (q) applied.push({ key: 'q', label: `“${q}”`, clear: () => setQuery('') })

  const reset = () => {
    setKind('all')
    setOutlet('all')
    setQuery('')
  }

  return (
    <>
      <section aria-labelledby="news-h" className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-[0.14] blur-3xl"
          style={{ background: 'radial-gradient(circle, rgb(var(--brass)), transparent 70%)' }}
        />
        <div className="container-page relative py-12 sm:py-16 lg:py-20">
          <a href="#press" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink">
            <ArrowIcon className="rotate-180" /> Back to press
          </a>
          <p className="mt-10 font-title text-xs font-semibold uppercase tracking-[0.45em] text-accent-text">Press</p>
          <h1 id="news-h" className="mt-3 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            News <span className="text-gold">&amp;</span> Coverage
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Interviews, reviews and news stories from national and international outlets.
          </p>
        </div>
      </section>

      <section aria-label="Articles" className="py-10 sm:py-14">
        <div className="container-page">
          <div className="rounded-2xl border border-line bg-surface/60 p-4 sm:p-5">
            <div
              role="group"
              aria-label="Type"
              className={`inline-flex max-w-full overflow-x-auto rounded-full border border-line bg-bg/60 p-1 ${NO_SCROLLBAR}`}
            >
              {kinds.map(({ k, n }) => {
                const on = kind === k
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setKind(k)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${
                      on ? 'bg-accent text-on-accent shadow-sm' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {kindLabel(k)} <span className={`ml-1 text-xs ${on ? 'opacity-70' : 'opacity-60'}`}>{n}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-[1fr_16rem_11rem]">
              <label className="relative block sm:col-span-2 lg:col-span-1">
                <span className="sr-only">Search articles</span>
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  inputMode="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
                  placeholder="Search headline or outlet"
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

              <label className="relative block">
                <span className="sr-only">Outlet</span>
                <select value={outletValue} onChange={(e) => setOutlet(e.target.value)} className={SELECT}>
                  <option value="all">All outlets ({inKind.length})</option>
                  {outlets.map(([o, n]) => (
                    <option key={o} value={o}>
                      {o} ({n})
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
              </label>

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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-ink">{visible.length}</span> of {results.length}
              {results.length !== PRESS.length && ` (${PRESS.length} in total)`} articles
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

          {visible.length ? (
            <>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((p) => (
                  <Article key={p.href} p={p} />
                ))}
              </div>
              {remaining > 0 && (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShown({ key: filterKey, n: limit + PAGE_SIZE })}
                    className="btn-ghost"
                  >
                    Show more <span className="text-muted">({remaining} left)</span>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
              <SearchIcon width={32} height={32} className="mx-auto text-muted" />
              <p className="mt-4 font-display text-2xl font-semibold">No articles match</p>
              <p className="mt-2 text-muted">Try another outlet or a different search term.</p>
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
