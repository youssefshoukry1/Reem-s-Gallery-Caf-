'use client'

import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import CafeDividerWaves from './cafe-divider-waves'
import './cafe-services.css'

const icons = {
  cup: 'M5 111c-1-9 26-15 51-15 27 0 48 6 48 15s-22 15-49 15S5 120 5 111Zm3 4c5-11 69-16 92 0M5 111c1 38 20 68 50 68s47-28 49-68m-92 23c3 11 8 19 14 25m76-39c28-9 33 27-11 33m10-26c16-4 14 15-6 20M25 170C-7 178-3 190 55 192c39 1 71-11 29-22M44 85c16-17-12-22-3-41m17 41c18-20-10-27 3-48m36 66c-2-30 18-52 56-66-3 41-17 65-49 70m1-5 35-51m-24 36-2-19m10 9 16-5m-28 22 15-2',
  laptop: 'M28 72h98q5 0 5 6v66H23V78q0-6 5-6Zm4 9h90v54H32zm-9 63-15 24q-3 6 4 6h128q7 0 4-6l-13-24m-121 19h132m-84 0 5-8h28l5 8m42-40h33M109 64a24 24 0 1 1 29 24M132 26v-9m19 15 5-8m9 22 8-4m-4 19h9m-12 17 8 4m-71-48-5-8m-4 19-8-4',
  dog: 'M39 61c-17-4-31 5-34 23-3 14 8 28 17 17 5-6 5-18 5-26m35-14c18-5 30 10 32 26 1 11-7 20-14 14-6-5-7-15-7-25M28 68c5-12 37-12 44 0m-48 28c0 16 11 25 26 25 16 0 25-10 26-26M39 93h.2m21 0h.2m-16 10q6-5 12 0l-6 5zm6 5v5m-8 0q4 4 8 0 4 4 8 0m-29 1c7 12 9 26 8 43l-6 7q-1 5 5 5h8q11-4 10-34m-1 26-5 7h13q10-1 9-28m7-31c17 6 30 17 34 36 6 24-13 25-30 24-8 0-11-7-4-10h10c-8-12-4-25 7-28m17 29c14-5 22-17 23-31 7 13 0 35-24 40m-1-118C88 34 110 14 126 34c16-20 39-1 20 17l-20 19Zm30-17q8 1 8 8',
  calendar: 'M34 41H17q-10 0-10 10v98q0 9 10 9h76M45 41h53m11 0h15q10 0 10 10v34M7 68h127M34 36a6 6 0 0 1 12 0v17a6 6 0 0 1-12 0zm64 0a6 6 0 0 1 12 0v17a6 6 0 0 1-12 0zM49 82h14v13H49zm25 0h14v13H74zm25 0h14m-89 25h14v13H24zm25 0h14v13H49zm25 0h14v13H74zm-50 24h14v13H24zm25 0h14v13H49zm25 0h14v13H74zm20-25 4-12q1-5 6-5h46q5 0 6 5l4 12m-70 0h74v12H90zm6 12 10 65q1 6 7 6h27q6 0 7-6l10-65m-57 44h53m-26-32c-10-2-16 16-7 21 10 5 20-14 12-20-5-3-6 9-11 15',
}

const services = [
  { icon: 'cup', title: 'Frühstück, Kaffee & Kuchen', text: 'Frühstück, Brunch und Spezialitätenkaffee. Dazu gibt es Kuchen sowie Bio- und vegane Optionen.' },
  { icon: 'laptop', title: 'Arbeiten & Entspannen', text: 'Ruhige Atmosphäre, sonnige Außenplätze und kostenloses WLAN.' },
  { icon: 'dog', title: 'Für alle willkommen', text: 'Familienfreundlich mit Kinderstühlen. Hunde sind willkommen.' },
  { icon: 'calendar', title: 'Service & Komfort', text: 'Tischreservierung, Speisen zum Mitnehmen und kontaktlose Kartenzahlung.' },
] as const

const amenities = ['Kostenloses WLAN', 'Hunde willkommen', 'Vegan & Bio', 'Außenbereich', 'Kinderfreundlich', 'NFC & Karte']

function ServiceIcon({ name, large = false }: { name: keyof typeof icons; large?: boolean }) {
  return <svg className="service-icon" viewBox={large ? "-9 8 195 195" : "0 0 27 26"} fill="none" stroke="currentColor" strokeWidth={large ? 3.25 : .95} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} pathLength={1} /></svg>
}

export default function CafeServices() {
  const [amenitiesPaused, setAmenitiesPaused] = useState(false)

  const grid = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const element = grid.current
    if (!element || !('IntersectionObserver' in window)) return

    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const reveal = gsap.timeline({ paused: true })
        .fromTo('.service-column', { opacity: 0, y: 20 }, {
          opacity: 1, y: 0, duration: .65, stagger: .15, ease: 'power2.out',
        }, 0)
        .fromTo('.service-icon path', {
          attr: { 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 },
        }, {
          attr: { 'stroke-dashoffset': 0 }, duration: 1.15, stagger: .15, ease: 'power1.inOut',
        }, .05)
        .fromTo('.service-separator line', {
          attr: { 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 },
        }, {
          attr: { 'stroke-dashoffset': 0 }, duration: .85, stagger: .15, ease: 'power1.inOut',
        }, .15)

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio < .12) return
        reveal.play()
        observer.disconnect()
      }, { threshold: .12 })

      observer.observe(element)
      return () => observer.disconnect()
    }, element)

    return () => motion.revert()
  }, [])

  return (
    <section
      className="cafe-services"
      id="services"
      lang="de"
      aria-labelledby="services-title"
      onPointerUp={(event) => {
        if (event.pointerType !== 'touch' || !window.matchMedia('(hover: none) and (prefers-reduced-motion: no-preference)').matches) return
        const icon = (event.target as Element).closest('.service-column')?.querySelector('.service-icon')
        icon?.setAttribute('data-spinning', '')
      }}
      onAnimationEnd={(event) => {
        if (event.animationName === 'services-icon-spin') (event.target as Element).removeAttribute('data-spinning')
      }}
    >
      <svg className="services-divider" viewBox="0 12 1200 64" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <CafeDividerWaves />
      </svg>
      <div className="services-inner">
        <header className="services-heading">
          <h2 id="services-title">Was wir bieten</h2>
          <p>Genuss, Ruhe &amp; Gastfreundschaft am Klausenerplatz</p>
        </header>
        <ul className="services-grid" ref={grid}>
          {services.map(({ icon, title, text }, index) => (
            <li className="service-column" key={icon}>
              {index > 0 && (
                <svg className="service-separator" viewBox="0 0 1 100" preserveAspectRatio="none" aria-hidden="true">
                  <line x1=".5" y1="0" x2=".5" y2="100" pathLength={1} />
                </svg>
              )}
              <ServiceIcon name={icon} large />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <div className="services-amenities" data-paused={amenitiesPaused}>
          <div className="amenities-viewport">
            <div className="amenities-track">
              {[false, true].map(duplicate => (
                <ul className="amenities-list" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                  {amenities.map(label => <li key={label}>{label}<span aria-hidden="true">•</span></li>)}
                </ul>
              ))}
            </div>
          </div>
          <button type="button" className="amenities-toggle" aria-pressed={amenitiesPaused} aria-label="Laufschrift pausieren" onClick={() => setAmenitiesPaused(value => !value)}>
            <span aria-hidden="true">{amenitiesPaused ? '▶' : 'Ⅱ'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
