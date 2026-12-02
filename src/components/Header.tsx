import { useEffect, useState } from 'react'
import { NAV, SITE, navHref } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'
import { CloseIcon, MenuIcon } from './Icons'
import type { Theme } from '../hooks/useTheme'
import shreeRam from '../assets/images/shree-ram-name.png'

interface Props {
  theme: Theme
  onToggleTheme: () => void
  /** Menu item to highlight while a full page (Films / News) is open. */
  pageActive?: string
}

// Home stays in IDS so scroll-tracking knows when we're at the top,
// but it isn't a menu item: the name on the left already links home.
const IDS = NAV.map((n) => n.id)
const MENU = NAV.filter((n) => n.id !== 'home')

/** Ignore tiny scroll jitters so the header doesn't flicker. */
const SCROLL_DELTA = 6
/** Never hide the header near the very top of the page. */
const ALWAYS_SHOW_BELOW = 80

export default function Header({ theme, onToggleTheme, pageActive }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const sectionActive = useActiveSection(IDS)
  const active = pageActive ?? sectionActive

  // Scroll down → hide header. Scroll up → show it again.
  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (y < ALWAYS_SHOW_BELOW) {
        setHidden(false)
      } else if (y > lastY + SCROLL_DELTA) {
        setHidden(true)
        setOpen(false)
      } else if (y < lastY - SCROLL_DELTA) {
        setHidden(false)
      }
      if (Math.abs(y - lastY) > SCROLL_DELTA) lastY = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      // keyboard users tabbing into the header must always see it
      onFocusCapture={() => setHidden(false)}
      className={`sticky top-0 z-40 border-b transition-[transform,background-color,border-color] duration-300 ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      } ${scrolled || open ? 'border-line bg-bg/90 backdrop-blur-md' : 'border-transparent bg-bg/0'}`}
    >
      <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
        <a
          href="#home"
          className="flex flex-col justify-self-start whitespace-nowrap leading-tight"
          aria-label={`${SITE.name} — top of page`}
        >
          <span className="font-display text-lg font-semibold tracking-tight">{SITE.name}</span>
          <span className="text-[11px] text-muted">{SITE.roles}</span>
        </a>

        <img
          src={shreeRam}
          alt="Shree Ram"
          width={285}
          height={65}
          className="h-5 w-auto select-none sm:h-7"
          draggable={false}
        />

        <div className="flex items-center justify-self-end gap-6 lg:gap-8">
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-8">
            {MENU.map((n) => (
              <a
                key={n.id}
                href={navHref(n.id)}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent-text after:transition-transform ${
                  active === n.id
                    ? 'text-ink after:scale-x-100'
                    : 'text-muted after:scale-x-0 hover:text-ink'
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line md:hidden">
          <ul className="container-page flex flex-col py-3">
            {MENU.map((n) => (
              <li key={n.id}>
                <a
                  href={navHref(n.id)}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-line/60 py-3.5 font-display text-xl ${
                    active === n.id ? 'text-accent-text' : 'text-ink'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}