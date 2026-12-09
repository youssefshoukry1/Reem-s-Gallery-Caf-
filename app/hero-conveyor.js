'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const dishes = [
  { name: 'black-salad', x: 90, y: 14 },
  { name: 'grapes', x: 55, y: 22 },
  { name: 'white-salad', x: 33, y: 35 },
  { name: 'cake', x: 24, y: 48 },
  { name: 'bread', x: 29, y: 61 },
  { name: 'croissant', x: 48, y: 73 },
  { name: 'pastry', x: 68, y: 83 },
  { name: 'latte', x: 94, y: 90 }
]

export default function HeroConveyor() {
  const [paused, setPaused] = useState(false)
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const keyframes = document.createElement('style')
    document.head.append(keyframes)
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    const mobile = window.matchMedia('(max-width: 850px)')
    const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => {
      const point = (x, y) => `${x * width / 330} ${y * height / 470}`
      const curve = `M ${point(425, 100)} C ${point(385, 66)} ${point(350, 65)} ${point(320, 62)} C ${point(196, 32)} ${point(103, 103)} ${point(100, 224)} S ${point(173, 412)} ${point(330, 421)} C ${point(360, 426)} ${point(395, 423)} ${point(425, 410)} L ${point(425, 100)} Z`
      const rx = width * .39
      const ry = height * .27
      const ellipse = `M ${width / 2 + rx} ${height / 2} a ${rx} ${ry} 0 1 1 ${-2 * rx} 0 a ${rx} ${ry} 0 1 1 ${2 * rx} 0 Z`
      path.setAttribute('d', mobile.matches ? ellipse : curve)
      const length = path.getTotalLength()
      const stops = 128
      const frames = Array.from({ length: stops + 1 }, (_, index) => {
        const progress = index / stops
        const { x, y } = path.getPointAtLength(length * progress)
        return `${progress * 100}%{transform:translate(${x.toFixed(2)}px,${y.toFixed(2)}px) translate(-50%,-50%)}`
      })
      keyframes.textContent = `@keyframes hero-conveyor-path{${frames.join('')}}`
      track.dataset.motionReady = 'true'
    })
    observer.observe(track)
    const visibility = new IntersectionObserver(([entry]) => {
      track.dataset.offscreen = String(!entry.isIntersecting)
    })
    visibility.observe(track)
    return () => {
      observer.disconnect()
      visibility.disconnect()
      keyframes.remove()
    }
  }, [])

  return (
    <div className="hero-ornaments" data-paused={paused}>
      <div className="hero-track" aria-hidden="true" ref={trackRef}>
        <svg viewBox="0 0 330 470" preserveAspectRatio="none" fill="none">
          <path className="hero-vine" d="M320 62C196 32 103 103 100 224S173 412 330 421M140 318Q150 276 177 263Q173 295 142 312M127 280Q102 248 111 223Q131 237 127 280M124 265Q150 213 179 206Q165 236 124 265M228 85Q267 72 273 96Q252 101 228 85M297 334Q266 307 248 316Q275 342 297 334M303 348Q284 318 292 281Q310 307 303 348" />
          <path className="hero-track-arrows" d="M175 74Q203 51 239 54m-8-8 9 8-10 6M73 209Q75 178 92 151m-11 5 11-6 2 12M135 361Q103 333 90 300m-4 11 4-11 10 7M252 445Q216 445 186 428m4 10-5-11 12-2M145 372Q136 413 87 434m8-9-8 9 12 4" />
        </svg>
        <svg className="hero-mobile-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <ellipse className="hero-vine" cx="50" cy="50" rx="39" ry="27" vectorEffect="non-scaling-stroke" />
        </svg>
        {dishes.map(({ name, x, y }, index) => (
          <div key={name} className="hero-sticker" style={{ '--x': x, '--y': y, '--phase': index / dishes.length }}>
            <Image src={`/images/stickers/${name}.webp`} alt="" width={180} height={180} />
          </div>
        ))}
      </div>
      <button className="hero-motion-control" type="button" onClick={() => setPaused(!paused)}>
        {paused ? 'Animation starten' : 'Animation pausieren'}
      </button>
    </div>
  )
}
