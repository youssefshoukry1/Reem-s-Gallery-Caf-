'use client'

import { useEffect } from 'react'

export default function HomeReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (entry.target.contains(document.activeElement)) continue
        entry.target.classList.add('home-reveal')
      }
    }, { rootMargin: '0px 0px -40px 0px', threshold: .05 })

    document.querySelectorAll('.story-copy, .services-heading, .gallery-curator h2').forEach(element => {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return null
}
