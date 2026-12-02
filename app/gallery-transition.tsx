'use client'

import { useEffect, useRef, useState } from 'react'

function brushstrokePath(width: number) {
  return `M0 43 C${width * .15} 43 ${width * .23} 22 ${width * .37} 31 S${width * .59} 57 ${width * .72} 43 S${width * .88} 28 ${width} 34`
}

export default function GalleryTransition() {
  const drawing = useRef<SVGSVGElement>(null)
  const motion = useRef<SVGAnimationElement>(null)
  const [width, setWidth] = useState(820)
  const brushstroke = brushstrokePath(width)

  useEffect(() => {
    const element = drawing.current
    if (!element || !('ResizeObserver' in window)) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(1, Math.round(entry.contentRect.width)))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = drawing.current
    const animation = motion.current
    if (!element || !animation || typeof animation.beginElement !== 'function' || !('IntersectionObserver' in window)) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) return
    element.dataset.drawing = 'ready'

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .35) return
      observer.disconnect()
      if (preference.matches) {
        delete element.dataset.drawing
        return
      }
      element.dataset.drawing = 'active'
      animation.beginElement()
    }, { threshold: .35 })
    observer.observe(element)
    return () => {
      observer.disconnect()
      delete element.dataset.drawing
    }
  }, [])

  return (
    <div className="gallery-transition" aria-hidden="true">
      <svg ref={drawing} viewBox={`0 0 ${width} 72`} preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="gallery-brush-ink">
            <stop stopColor="#b49b77" />
            <stop offset=".52" stopColor="#9b6647" />
            <stop offset="1" stopColor="#c0976d" />
          </linearGradient>
        </defs>
        <path className="gallery-brushstroke" d={brushstroke} pathLength={1} stroke="url(#gallery-brush-ink)" />
        <g className="gallery-brush">
          <animateMotion
            ref={motion}
            path={brushstroke}
            begin="indefinite"
            dur="20s"
            repeatCount="indefinite"
            calcMode="spline"
            keyPoints="0;1;0"
            keyTimes="0;.5;1"
            keySplines=".42 0 .58 1; .42 0 .58 1"
          />
          <path d="M13-15 32-32a2 2 0 0 1 3 3L19-9Z" fill="#795236" />
          <path d="m8-11 5-5 6 6-5 5Z" fill="#bd9864" />
          <path d="M0 0c2-7 3-10 8-11l6 6C11-1 6 1 0 0Z" fill="#9b6647" />
        </g>
      </svg>
    </div>
  )
}
