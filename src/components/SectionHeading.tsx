import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  intro?: ReactNode
  className?: string
}

export default function SectionHeading({ id, title, intro, className = '' }: Props) {
  return (
    <div className={`max-w-3xl ${className || 'mb-12'}`}>
      <h2 id={id} className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  )
}