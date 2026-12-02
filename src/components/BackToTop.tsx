import { ArrowIcon } from './Icons'

/** Floating "back to top" button, always visible in the bottom-right corner. */
export default function BackToTop() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-accent text-on-accent shadow-lg ring-1 ring-black/10 transition-transform duration-200 hover:-translate-y-1 active:scale-95 sm:bottom-7 sm:right-7 dark:ring-white/10"
    >
      <ArrowIcon className="-rotate-90" width={20} height={20} />
    </button>
  )
}