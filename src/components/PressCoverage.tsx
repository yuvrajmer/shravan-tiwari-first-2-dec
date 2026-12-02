import { PRESS } from '../data/Press'
import { ArrowIcon } from './Icons'

/** How many articles the home page lists next to the Latest story. */
const HOME_LIST = 5

export default function PressCoverage() {
  const latest = PRESS[0]
  const more = PRESS.slice(1, 1 + HOME_LIST)
  if (!latest) return null

  return (
    <div className="mt-16">
      <div className="flex items-center gap-4">
        <h3 className="font-title text-xs font-semibold uppercase tracking-[0.4em] text-accent-text">In the news</h3>
        <span aria-hidden className="h-px flex-1 bg-line" />
        <a href="#/news" className="link-quiet inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold">
          Show all {PRESS.length} <ArrowIcon />
        </a>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        {/* Latest story */}
        <a
          href={latest.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-7 lg:min-h-[32rem]"
        >
          <img
            src={latest.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/5"
          />
          <div className="p-6 text-white sm:p-9">
            <p className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em]">
              <span className="rounded-full bg-white/90 px-3 py-1 text-black">Latest</span>
              <span className="text-white/80">
                {latest.outlet} · {latest.kind}
                {latest.date ? ` · ${latest.date}` : ''}
              </span>
            </p>
            <h4 className="mt-4 max-w-2xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
              {latest.title}
            </h4>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/90">
              Read article <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </a>

        {/* More coverage */}
        <div className="flex flex-col rounded-2xl border border-line bg-surface/60 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-line p-5 sm:px-6">
            <h4 className="font-display text-lg font-semibold">More coverage</h4>
            <span className="text-xs text-muted">{PRESS.length} articles in total</span>
          </div>
          <ul className="flex-1 divide-y divide-line">
            {more.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-brass/5 sm:px-6"
                >
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-lg border border-line object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                      {p.outlet}
                      <span className="text-muted">
                        {' '}
                        · {p.kind}
                        {p.date ? ` · ${p.date}` : ''}
                      </span>
                    </p>
                    <h5 className="mt-1 line-clamp-2 font-sans text-sm font-medium leading-snug group-hover:text-accent-text">
                      {p.title}
                    </h5>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#/news"
            className="flex items-center justify-between gap-2 border-t border-line px-5 py-4 text-sm font-semibold text-accent-text transition-colors hover:bg-brass/5 sm:px-6"
          >
            Show all news &amp; coverage <ArrowIcon />
          </a>
        </div>
      </div>
    </div>
  )
}
