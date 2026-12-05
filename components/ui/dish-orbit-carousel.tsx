'use client'

import SteamWisps from './steam-wisps'
import Image from 'next/image'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import './dish-orbit-carousel.css'

export type Dish = {
  id: string
  title: string
  subtitle: string
  image: string
  price: string
  description: string
  ingredients: string
  accent: string
  rating?: number
  categories: Array<'breakfast' | 'coffee' | 'pastry' | 'coffee-and-cake'>
}

type Props = {
  dishes: Dish[]
  height?: string
  fontSrc?: string | null
}

const filters = [
  { id: 'all', label: 'Alle' },
  { id: 'coffee-and-cake', label: 'Kaffee & Kuchen' },
  { id: 'breakfast', label: 'Frühstück' },
  { id: 'coffee', label: 'Kaffee & Tee' },
  { id: 'pastry', label: 'Gebäck' }
] as const

const desktopMotion = '(min-width: 900px) and (min-height: 790px) and (prefers-reduced-motion: no-preference)'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const scrollStep = 220
const formatIndex = (index: number) => String(index).padStart(2, '0')

function OliveBranch({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 140 190" aria-hidden="true" fill="none">
      <path d="M12 182C42 149 64 111 110 31M43 142Q13 129 18 97Q43 119 43 142ZM53 128Q73 98 113 105Q85 124 53 128ZM67 106Q42 82 48 56Q68 76 67 106ZM80 83Q111 58 133 67Q114 85 80 83ZM96 55Q75 37 82 9Q103 32 96 55ZM108 36Q119 11 139 3Q131 28 108 36Z"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MenuThumbnail({ dish }: { dish: Dish }) {
  return (
    <>
      <span className="dsh-thumbnail-plate">
        <Image src={dish.image} alt="" fill sizes="90px" />
      </span>
      <span className="dsh-thumbnail-name">{dish.subtitle}</span>
      <span className="dsh-thumbnail-price">{dish.price}</span>
    </>
  )
}

export default function DishOrbitCarousel({ dishes, height = '100vh', fontSrc = null }: Props) {
  if (!dishes.length) return null
  return <DishOrbitStage dishes={dishes} height={height} fontSrc={fontSrc} />
}

function DishOrbitStage({ dishes: catalog, height, fontSrc }: Required<Props>) {
  const artId = useId()
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all')
  const dishes = filter === 'all' ? catalog : catalog.filter(item => item.categories.includes(filter))
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [pinned, setPinned] = useState(false)
  const [autoplay, setAutoplay] = useState(true)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const stage = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const activeIndex = useRef(0)
  const previous = useRef(0)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const plates = useRef<Array<HTMLDivElement | null>>([])
  const menuAnimations = useRef<Animation[]>([])
  const count = dishes.length
  const dish = dishes[active] ?? dishes[0]
  const stripStart = Math.max(0, Math.min(active - 1, count - 4))
  const thumbs = dishes.slice(stripStart, stripStart + 4)

  useEffect(() => {
    const query = window.matchMedia(desktopMotion)
    const update = () => setPinned(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const root = stage.current
    if (!root) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting && entry.intersectionRatio >= .2)
    }, { threshold: .2 })
    const motion = window.matchMedia(reducedMotion)
    const updateMotion = () => { if (motion.matches) setAutoplay(false) }
    const updateVisibility = () => setPageVisible(!document.hidden)
    observer.observe(root)
    updateMotion()
    updateVisibility()
    motion.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!autoplay || !inView || !pageVisible || count < 2) return
    const timer = window.setTimeout(() => {
      const next = (activeIndex.current + 1) % count
      activeIndex.current = next
      setDirection(1)
      setActive(next)
    }, 4000)
    return () => window.clearTimeout(timer)
  }, [active, autoplay, count, filter, inView, pageVisible])

  useEffect(() => {
    if (!pinned || count < 2) return
    let frame = 0
    function update() {
      frame = 0
      const top = track.current?.getBoundingClientRect().top ?? 0
      const next = Math.min(count - 1, Math.max(0, Math.round(-top / scrollStep)))
      if (next === activeIndex.current) return
      setDirection(next > activeIndex.current ? 1 : -1)
      activeIndex.current = next
      setActive(next)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [count, pinned])

  useLayoutEffect(() => {
    const from = previous.current
    previous.current = active
    if (from === active || window.matchMedia(reducedMotion).matches) return
    menuAnimations.current.forEach(animation => animation.cancel())
    const outgoing = plates.current[from]
    const incoming = plates.current[active]
    if (!outgoing || !incoming) return
    menuAnimations.current = [
      outgoing.animate([
        { opacity: 1, visibility: 'visible', transform: 'rotate(0deg)' },
        { opacity: 0, visibility: 'visible', transform: 'rotate(' + (direction * 30) + 'deg)' }
      ], { duration: 620, easing: 'ease-in' }),
      incoming.animate([
        { opacity: 0, transform: 'rotate(' + (direction * -30) + 'deg)' },
        { opacity: 1, transform: 'rotate(0deg)' }
      ], { duration: 840, easing: 'cubic-bezier(.18,.74,.24,1)' })
    ]
    return () => menuAnimations.current.forEach(animation => animation.cancel())
  }, [active, direction])

  function choose(index: number) {
    if (count < 2) return
    const next = (index + count) % count
    if (next === activeIndex.current) return
    const forward = (next - activeIndex.current + count) % count
    setDirection(forward <= count / 2 ? 1 : -1)
    activeIndex.current = next
    setActive(next)
    if (pinned && track.current) {
      const top = track.current.getBoundingClientRect().top
      if (top <= 1 && top >= -(count - 1) * scrollStep - 1) {
        window.scrollTo({ top: window.scrollY + top + next * scrollStep, behavior: 'instant' })
      }
    }
  }

  function changeFilter(next: typeof filter) {
    if (next === filter) return
    menuAnimations.current.forEach(animation => animation.cancel())
    previous.current = 0
    activeIndex.current = 0
    if (pinned && track.current) {
      const top = track.current.getBoundingClientRect().top
      if (top < 0 && top >= -(count - 1) * scrollStep - 1) {
        window.scrollTo({ top: window.scrollY + top, behavior: 'instant' })
      }
    }
    setActive(0)
    setFilter(next)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest('[data-dsh-filters]')) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    choose(active + (event.key === 'ArrowRight' ? 1 : -1))
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipe.current
    swipe.current = null
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) choose(active + (dx < 0 ? 1 : -1))
  }

  const style = {
    '--dsh-height': height,
    '--dsh-scroll': Math.max(0, count - 1) * scrollStep + 'px',
    '--dsh-accent': dish?.accent ?? '#C5B388'
  } as CSSProperties

  return (
    <div ref={track} className="dsh-trk" data-pinned={pinned && count > 1} style={style}>
      {fontSrc && <style>{'@font-face{font-family:dsh-custom;src:url(' + JSON.stringify(fontSrc) + ');font-display:swap}.dsh-root{--dsh-sans:dsh-custom,Inter,sans-serif}'}</style>}
      <div ref={stage} className="dsh-root" role="region" aria-roledescription="Karussell" aria-label="Auswahl aus der Speisekarte"
        tabIndex={0} onKeyDown={onKeyDown}>
        <div className="dsh-decoration" aria-hidden="true">
          <OliveBranch className="dsh-olive dsh-olive-left" />
        </div>
        <header className="dsh-header">
          <p className="dsh-eyebrow">Handgemacht &amp; frisch</p>
          <h2>Unsere Speisekarte</h2>
          <svg className="dsh-header-divider" viewBox="0 0 450 38" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 26h133m180 0h133M135 26q36-20 85 5m95-5q-36-20-85 5m-14 0a10 10 0 0 1 18 0M225 9v12m-8-11 4 12m-12-9 7 10m-15-6 11 9m21-16-4 12m12-9-7 10m15-6-11 9" />
              <path d="M151 22q-20-1-29-11q21 0 29 11Zm11-4q-14-5-18-16q15 5 18 16Zm1 3q-14 16-34 16q14-13 34-16Zm17-1q-12-8-15-18q15 7 15 18Zm8 2q-12 14-26 14q9-11 26-14Zm20 7q-16-9-18-21q12 6 18 21Zm91-7q20-1 29-11q-21 0-29 11Zm-11-4q14-5 18-16q-15 5-18 16Zm-1 3q14 16 34 16q-14-13-34-16Zm-17-1q12-8 15-18q-15 7-15 18Zm-8 2q12 14 26 14q-9-11-26-14Zm-20 7q16-9 18-21q-12 6-18 21Z" />
            </g>
          </svg>
          <div data-dsh-filters className="dsh-filters" role="group" aria-label="Speisekarte filtern">
            {filters.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => changeFilter(id)}>{label}</button>
            ))}
          </div>
          <button className="dsh-autoplay" type="button" aria-label={autoplay ? 'Automatischen Wechsel pausieren' : 'Automatischen Wechsel starten'}
            disabled={count < 2} onClick={() => setAutoplay(value => !value)}>{autoplay ? 'Animation stoppen' : 'Animation starten'}
            <svg className="dsh-autoplay-arrow" viewBox="0 0 46 24" fill="none" aria-hidden="true">
              <path d="M2 4c9 10 24 15 41 10m-8-4 8 4-6 7" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </header>
        {dish ? <div className="dsh-canvas">
          <div className="dsh-pager">
            <div className="dsh-pager-dots" role="group" aria-label="Gericht auswählen">
              {dishes.map((item, index) => (
                <button key={item.id} type="button" aria-label={item.title + ' ' + item.subtitle}
                  aria-current={index === active ? 'true' : undefined} onClick={() => choose(index)} />
              ))}
            </div>
            <span className="dsh-counter" aria-hidden="true"><strong>{formatIndex(active + 1)}</strong> / {formatIndex(count)}</span>
          </div>
          <div className="dsh-visual" onPointerDown={event => {
            swipe.current = { x: event.clientX, y: event.clientY }
            event.currentTarget.setPointerCapture(event.pointerId)
          }} onPointerUp={onPointerUp} onPointerCancel={() => { swipe.current = null }}>
            <svg className="dsh-arc" viewBox="0 0 500 500" fill="none" aria-hidden="true">
              <path d="M420 74C491 80 463 214 399 324C331 443 199 495 94 444C159 460 302 398 374 281C430 191 456 94 420 74Z" fill="var(--dsh-accent)" />
              <path d="M405 78C488 51 478 201 367 334C260 461 103 495 43 433C17 405 28 359 56 319"
                stroke="var(--dsh-accent)" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <svg className="dsh-sunburst" viewBox="0 0 500 500" fill="none" aria-hidden="true">
              <path d="M84 148l-28-8m34-4L68 122m30 3-21-23m31 14-12-28m25 22-5-30m18 26 4-25m267 263 28 6m-34 7 25 16m-32-5 18 21m-30-12 11 28m-25-21 4 26"
                stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <svg className="dsh-line-art" viewBox="0 0 500 500" fill="none" aria-hidden="true">
              <defs>
                <g id={artId + '-bean'}>
                  <ellipse rx="13" ry="8" />
                  <path d="M-12 1C-5-5 2 5 12-1M-10 3C-5 0 3 6 10 1" />
                </g>
                <g id={artId + '-stick'}>
                  <path d="M-49-7H48A7 7 0 0 1 48 7H-49M-45-5q32 2 86 0m-86 4q32 3 86 1m-86 4q42-3 85-1" />
                  <ellipse cx="-49" rx="7" ry="7" /><ellipse cx="-49" rx="4" ry="4" />
                  <path d="M-50-2q4-2 3 2q-1 3-4 1" />
                </g>
                <g id={artId + '-wheat'}>
                  <path d="M0 87Q6 48 0 4M1 77l-8-13m8 4 8-12m-8 3-10-12m11 4 10-12m-12 3-9-10m10 0 8-12M0 22-7 12m7 1L3 3M1 64q-13-1-12-15q9 6 12 15Zm1-7q1-13 13-16q-6 12-13 16Zm-1-8q-13-5-13-17q11 6 13 17Zm0-8q3-12 12-15q-4 11-12 15Zm0-9Q-9 25-7 18q7 3 8 14Zm0-9Q0 12 7 9q0 8-6 14Z" />
                </g>
              </defs>
              <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <use href={'#' + artId + '-bean'} transform="translate(304 23) rotate(34)" />
                <use href={'#' + artId + '-bean'} transform="translate(288 44) rotate(-16)" />
                <use href={'#' + artId + '-bean'} transform="translate(322 46) rotate(-22)" />
                <use href={'#' + artId + '-bean'} transform="translate(471 195) rotate(-61)" />
                <use href={'#' + artId + '-bean'} transform="translate(476 226) rotate(23)" />
                <use href={'#' + artId + '-bean'} transform="translate(462 255) rotate(-28)" />
                <use href={'#' + artId + '-bean'} transform="translate(100 442) rotate(-37)" />
                <use href={'#' + artId + '-bean'} transform="translate(125 461) rotate(12)" />
                <use href={'#' + artId + '-bean'} transform="translate(94 468) rotate(-14)" />
                <use href={'#' + artId + '-stick'} transform="translate(416 85) rotate(38) scale(.8)" />
                <use href={'#' + artId + '-stick'} transform="translate(424 92) rotate(71) scale(.9)" />
                <use href={'#' + artId + '-stick'} transform="translate(228 466) rotate(23) scale(.9)" />
                <use href={'#' + artId + '-stick'} transform="translate(229 470) rotate(-23)" />
                <use href={'#' + artId + '-wheat'} transform="translate(22 331) rotate(-47) scale(.89)" />
                <use href={'#' + artId + '-wheat'} transform="translate(38 316) rotate(-34)" />
                <use href={'#' + artId + '-wheat'} transform="translate(57 337) rotate(-31) scale(.82)" />
                <g stroke="#74805e">
                  <path d="M337 466c42-16 84-49 133-100m-98 80q3-30 22-47q-1 26-22 47Zm16-11q42-24 75-20q-29 18-75 20Zm17-17q3-32 24-47q-4 27-24 47Zm26-24q16-30 47-41q-13 27-47 41Zm-62 54q35-10 64 3q-30 8-64-3Z" />
                  <ellipse cx="407" cy="437" rx="6" ry="9" transform="rotate(43 407 437)" />
                  <ellipse cx="389" cy="454" rx="6" ry="8" transform="rotate(-38 389 454)" />
                </g>
              </g>
            </svg>
            <div className="dsh-plate-window">
              {dishes.map((item, index) => (
                <div className="dsh-plate" data-pastry={item.subtitle === 'Pistazien-Croissant'} key={item.id} data-active={index === active} aria-hidden={index !== active}
                  ref={element => { plates.current[index] = element }}>
                  <Image src={item.image} alt={item.title + ' ' + item.subtitle} fill sizes="(max-width: 899px) 75vw, 38vw" draggable={false} />
                </div>
              ))}
            </div>
          </div>
          <div className="dsh-detail">
            <div className="dsh-copy-stack" aria-live={autoplay ? "off" : "polite"} aria-atomic="true">
              {catalog.map(item => (
                <div className="dsh-copy" key={item.id} data-active={item.id === dish.id} inert={item.id !== dish.id} aria-hidden={item.id !== dish.id}>
                  <p className="dsh-eyebrow dsh-dish-kicker">Speisekarte</p>
                  <h3 className="dsh-title"><span>{item.title}</span> <strong>{item.subtitle}</strong></h3>
                  <p className="dsh-price">{item.price}{item.rating !== undefined && <span title="Beispielbewertung" aria-label={'Beispielbewertung ' + item.rating + ' von 5'}>★ {item.rating.toFixed(1)} <small>Demo</small></span>}</p>
                  <p className="dsh-description">{item.description}</p>
                  {item.ingredients && <p className="dsh-ingredients"><strong>Zutaten:</strong> {item.ingredients}</p>}
                </div>
              ))}
            </div>
            <a className="dsh-full-link steam-cta" href="/menu">
              Komplette Speisekarte <span className="steam-cta-arrow" aria-hidden="true">→</span>
              <SteamWisps />
            </a>
            <div className="dsh-strip" role="group" aria-label="Gerichte durchblättern">
              <button className="dsh-arrow" aria-label="Vorheriges Gericht" type="button" disabled={count < 2} onClick={() => choose(active - 1)}>
                <svg viewBox="0 0 16 24" aria-hidden="true"><path d="m10 5-7 7 7 7" /></svg>
              </button>
              <div className="dsh-thumbs">
                {thumbs.map((item, index) => (
                  <button type="button" key={item.id} aria-label={item.title + ' ' + item.subtitle + ', ' + item.price}
                    aria-current={item.id === dish.id ? 'true' : undefined} onClick={() => choose(stripStart + index)}>
                    <MenuThumbnail dish={item} />
                  </button>
                ))}
              </div>
              <button className="dsh-arrow" aria-label="Nächstes Gericht" type="button" disabled={count < 2} onClick={() => choose(active + 1)}>
                <svg viewBox="0 0 16 24" aria-hidden="true"><path d="m6 5 7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div> : <p className="dsh-empty">Keine Einträge in dieser Kategorie.</p>}
        <div className="dsh-peek">
          <div className="dsh-peek-cards">
            <a href="#galerie" aria-label="Galerie"><Image src="/images/reems-postcard-art.webp" alt="" width={72} height={72} /></a>
            <a href="/menu" aria-label="Speisekarte"><Image src="/images/hero-croissant.webp" alt="" width={72} height={72} /></a>
            <a href="#besuch" aria-label="Besuch"><Image src="/images/terrace-wide.webp" alt="" width={72} height={72} /></a>
          </div>
        </div>
      </div>
    </div>
  )
}
