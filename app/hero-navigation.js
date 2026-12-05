'use client'

import { useRef, useState } from 'react'
import ArtisanOrnament from './artisan-ornament'
import SteamWisps from '../components/ui/steam-wisps'

export default function HeroNavigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function closeMenu() {
    if (!open) return

    setOpen(false)
    toggle.current?.focus()
  }

  return (
    <div className="hero-navigation" onKeyDown={(event) => {
      if (event.key === 'Escape') closeMenu()
    }}>
      <button
        ref={toggle}
        className="hero-menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="hero-nav"
        onClick={() => setOpen(!open)}
      >
        <span className="hero-menu-icon" aria-hidden="true"><i /><i /></span>
        Menü
      </button>
      <nav id="hero-nav" aria-label="Hauptnavigation">
        <div className="hero-menu-ornament"><ArtisanOrnament /></div>
        <a href="#oben" aria-current="page" onClick={closeMenu}>Startseite</a>
        <a href="#bistro" onClick={closeMenu}>Speisekarte</a>
        <a href="#ueber-uns" onClick={closeMenu}>Über uns</a>
        <a href="#galerie" onClick={closeMenu}>Galerie</a>
        <a className="hero-menu-book steam-cta" href="tel:+493065856474" onClick={closeMenu}>
          Reservieren<span className="hero-menu-steam"><SteamWisps /></span>
        </a>
      </nav>
    </div>
  )
}
