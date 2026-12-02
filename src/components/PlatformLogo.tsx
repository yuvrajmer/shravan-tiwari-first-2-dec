import { PLATFORMS } from '../data/Platforms'

/** Logo for a streaming platform: image > SVG mark > text wordmark. Accessible name always present. */
export default function PlatformLogo({ id, size = 'md' }: { id: string; size?: 'sm' | 'md' }) {
  const sm = size === 'sm'
  const p = PLATFORMS[id]
  if (!p) return null
  const box = `inline-flex items-center justify-center border border-line bg-surface transition-colors group-hover:border-brass/60 ${
    sm ? 'h-8 min-w-8 rounded-md px-2' : 'h-14 min-w-14 rounded-xl px-5'
  }`
  if (p.image)
    return (
      <span className={box} title={p.name}>
        <img src={p.image} alt={p.name} className={sm ? 'h-4 w-auto' : 'h-7 w-auto'} loading="lazy" />
      </span>
    )
  if (p.icon)
    return (
      <span className={box} title={p.name} style={p.color ? { color: p.color } : undefined}>
        <svg viewBox={p.viewBox ?? '0 0 24 24'} role="img" aria-label={p.name} className={`w-auto fill-current text-inherit ${p.viewBox && p.id !== 'netflix' && p.id !== 'appletv' ? (sm ? 'h-3' : 'h-5') : sm ? 'h-4' : 'h-7'}`}>
          <path d={p.icon} />
        </svg>
      </span>
    )
  return (
    <span className={`${box} font-display ${sm ? 'text-[11px]' : 'text-base'} font-bold tracking-wide`} title={p.name}>
      {p.name}
    </span>
  )
}