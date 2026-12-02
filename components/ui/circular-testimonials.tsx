'use client'

import { useEffect, useState, type ReactNode } from 'react'
import './circular-testimonials.css'

type Testimonial = { id: string; content: ReactNode }

export default function CircularTestimonials({ items }: { items: readonly Testimonial[] }) {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovering, setHovering] = useState(false)
  const [focused, setFocused] = useState(false)
  const count = items.length
  const current = count ? active % count : 0

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => {
      if (preference.matches) setPlaying(false)
    }
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (!playing || hovering || focused || count < 2) return
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % count), 6500)
    return () => window.clearTimeout(timer)
  }, [active, playing, hovering, focused, count])

  function move(direction: number) {
    if (count < 2) return
    setActive((current) => (current + direction + count) % count)
  }

  if (!count) return null

  return (
    <div
      className="circular-testimonials"
      role="group"
      aria-label="Gästestimmen"
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }}
    >
      <ul className="circular-testimonials-stack" aria-live={playing && !focused ? 'off' : 'polite'}>
        {items.map(({ id, content }, index) => {
          const offset = (index - current + count) % count
          const position = offset === 0 ? 'active' : offset === 1 ? 'next' : offset === count - 1 ? 'previous' : 'hidden'
          return (
            <li
              className="circular-testimonials-slide"
              data-position={position}
              aria-hidden={offset !== 0}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              key={id}
            >
              {content}
            </li>
          )
        })}
      </ul>
      {count > 1 && (
        <div className="circular-testimonials-controls">
          <button type="button" aria-label="Vorherige Gästestimme" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Nächste Gästestimme" onClick={() => move(1)}>→</button>
          <button className="circular-testimonials-toggle" type="button" onClick={() => setPlaying(!playing)}>
            {playing ? 'Pause' : 'Abspielen'}
          </button>
        </div>
      )}
    </div>
  )
}
