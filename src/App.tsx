import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'
import { useRoute } from './hooks/useRoute'
import FilmModal from './components/FilmModal'
import BackToTop from './components/BackToTop'
import type { Film } from './data/films'
import Hero from './sections/Hero'
import About from './sections/About'
import Films from './sections/Films'
import Press from './sections/Press'
import Contact from './sections/Contact'
import FilmsPage from './pages/FilmsPage'
import NewsPage from './pages/NewsPage'

export default function App() {
  const { theme, toggle } = useTheme()
  const { route, hash, replace } = useRoute()
  const [active, setActive] = useState<Film | null>(null)
  const prevPage = useRef(route.page)

  // Switching pages: films page opens at the top; going home jumps to the clicked section (e.g. #about).
  useEffect(() => {
    if (prevPage.current === route.page) return
    prevPage.current = route.page
    setActive(null)
    const target = route.page === 'home' && hash.length > 1 ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [route.page, hash])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggle} pageActive={route.page === 'films' ? 'films' : route.page === 'news' ? 'news' : undefined} />
      <main id="main">
        {route.page === 'news' ? (
          <NewsPage />
        ) : route.page === 'films' ? (
          <FilmsPage
            filter={route.filter}
            onFilterChange={(f) => replace(f === 'all' ? '#/films' : `#/films/${f}`)}
            onOpen={setActive}
          />
        ) : (
          <>
            <Hero onOpen={setActive} />
            <About />
            <Films onOpen={setActive} />
            <Press />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
      <FilmModal film={active} onClose={() => setActive(null)} />
    </>
  )
}
