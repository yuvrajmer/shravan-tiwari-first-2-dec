import { useCallback, useMemo, useSyncExternalStore } from 'react'

export type FilmsFilter = 'all' | 'feature' | 'series'
export type Route = { page: 'home' } | { page: 'films'; filter: FilmsFilter } | { page: 'news' }

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  window.addEventListener('routechange', cb)
  return () => {
    window.removeEventListener('hashchange', cb)
    window.removeEventListener('routechange', cb)
  }
}

/**
 * Tiny hash router (no extra dependency, works on any static host):
 *   #/films            -> all films
 *   #/films/feature    -> feature films
 *   #/films/series     -> television series
 *   #/news             -> all press coverage
 * Any other hash (#about, #contact ...) is the home page.
 */
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)

  const route = useMemo<Route>(() => {
    if (/^#\/news\/?$/.test(hash)) return { page: 'news' }
    const m = hash.match(/^#\/films(?:\/(feature|series))?\/?$/)
    return m ? { page: 'films', filter: (m[1] as FilmsFilter) ?? 'all' } : { page: 'home' }
  }, [hash])

  /** Change the URL without adding a history entry (used by the filter tabs). */
  const replace = useCallback((to: string) => {
    window.history.replaceState(null, '', to)
    window.dispatchEvent(new Event('routechange'))
  }, [])

  return { route, hash, replace }
}
