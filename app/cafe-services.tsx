'use client'

import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import CafeDividerWaves from './cafe-divider-waves'
﻿import './cafe-services.css'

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

const amenities = [
  ['wifi', 'Kostenloses WLAN'], ['pet', 'Hunde willkommen'], ['leaf', 'Vegan & Bio'],
  ['terrace', 'Außenbereich'], ['child', 'Kinderfreundlich'], ['nfc', 'NFC & Karte'],
] as const

function ServiceIcon({ name, large = false }: { name: keyof typeof icons; large?: boolean }) {
  return <svg className="service-icon" viewBox={large ? "-9 8 195 195" : "0 0 27 26"} fill="none" stroke="currentColor" strokeWidth={large ? 3.25 : .95} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} pathLength={1} /></svg>
}

const amenityArtwork = {
  wifi: <>
    <path d="M6 15a17 17 0 0 1 24 0M11 20a10 10 0 0 1 14 0" strokeWidth="3.8" />
    <circle cx="18" cy="25.5" r="3.2" fill="currentColor" stroke="none" />
  </>,
  pet: <path fill="currentColor" stroke="none" d="M24 5c2.3-.1 3.7 1.1 4.2 2.7l3 .8c.5 1.7-1 2.8-3.8 2.7l-1 1.1c.4 3.2 3.6 6.2.7 10.6-1.3 2-1.4 4.1-.7 6.5h1.1c1.1 0 1.5 1.9.3 1.9h-3.5c-1-2.6-1.3-5.6-.4-8.3-1.6 1.7-2.2 4.2-2.6 6.4h1.2c1.2 0 1.5 1.9.2 1.9H13c-3.7 0-4.6-2.6-4.2-5.2.6-4.4 4.7-6.1 7.3-8.9 1.5-1.7 2.5-3.5 3.2-5.6 2.9.5 4.4-1.6 3.4-3.7.2 1.9-1.7 4.1-4.3 2.5-2-1.2 1.5-5.1 5.6-5.4ZM7.7 29c-5.1-4-2.1-10.6 3.7-11.2-4.8 2.8-5.2 6.2-3.7 8.4Z" />,
  leaf: <>
    <path fill="#40413e" stroke="none" d="M18 29C12 14 25 14 31 5c3 18-2 24-13 24ZM17 29C7 30 3 23 5 13c3 5 11 4 12 16Z" />
    <path d="M18 29c2-5 5-9 9-13m-7 9c3 0 5-1 7-3m-10 7c-4-2-7-5-9-8" stroke="#ebe6da" strokeWidth="1.2" />
  </>,
  terrace: <>
    <path d="M3 3h30v4c0 4-6 4-6 0 0 4-6 4-6 0 0 4-6 4-6 0 0 4-6 4-6 0 0 4-6 4-6 0Zm6 0v4m6-4v4m6-4v4m6-4v4M11 19h14v3H11Zm7 3v7l-3 3h6l-3-3M3 15c2 2 2 5 2 9m0 4-2 4m5-4 2 4m21-8c0-4 0-7 2-9m-2 13 2 4m-5-4-2 4M4 24h6v4H4zm22 0h6v4h-6z" />
    <path d="M14 18l-1-3h4l-1 3m5 0-1-3h4l-1 3" stroke="#278681" />
  </>,
  child: <g color="#000" strokeWidth="2.1">
    <path d="M4.7 20.3a3.3 3.3 0 0 1 3.1-3.4 14.2 14.2 0 0 1 27 0 3.5 3.5 0 0 1 0 7 14.2 14.2 0 0 1-27 0 3.4 3.4 0 0 1-3.1-3.6Z" transform="translate(-2 -2) scale(.95)" />
    <path d="M11.5 3.5c.6 3.4 4.2 3.3 6.3 3.3 4.5 0 5.7 5.6 2 7.7-2.8 1.6-6-.3-6.4-2.6M16 6.8c-2.1-.5-2.8-2-3-3.5" />
    <path d="M10 19.3a2.3 2.3 0 0 1 4.6 0m7-0a2.3 2.3 0 0 1 4.6 0m-11.8 6a5.1 5.1 0 0 0 7.2 0" />
  </g>,
  nfc: <>
    <path d="M22 6C11 1 2 7 2 14c0 5 4 8 9 9m-5-11q2 2 0 4m3-6q3 4 0 8m3-9q4 5 0 10" strokeWidth="1.15" />
    <rect x="15" y="7" width="13" height="24" rx="1.8" transform="rotate(14 21.5 19)" />
    <path d="m18 9 9 2m-12 16 9 2m2-8-3-3c-1-1-3 0-2 2l3 5c-1 4 1 6 4 8m-1-17 4 4c1 1 1 2 2 13" fill="#ebe6da" />
  </>,
}

function AmenityIcon({ name }: { name: keyof typeof amenityArtwork }) {
  return (
    <svg className="service-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {amenityArtwork[name]}
    </svg>
  )
}

export default function CafeServices() {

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
        const icon = (event.target as Element).closest('.service-column, .services-amenities li')?.querySelector('.service-icon')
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
        <ul className="services-amenities">
          {amenities.map(([icon, label]) => (
            <li key={icon}><AmenityIcon name={icon} /><span>{label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
