import SteamWisps from '../components/ui/steam-wisps'
import Image from 'next/image'
import ArtisanOrnament from './artisan-ornament'
import HeroConveyor from './hero-conveyor'
import BistroOrbitSection from './bistro-orbit-section'
import CafeStory from './cafe-story'
import CafeServices from './cafe-services'
import CafeGallery from './cafe-gallery'
import CafeReviews from './cafe-reviews'
import CafeFooter from './cafe-footer'

const maps = 'https://maps.app.goo.gl/UnguuptiRSp9dK1D8?g_st=iwb'
const instagram = 'https://www.instagram.com/reemgallerycafe/'

export default function Home() {
  return (
    <>
      <main>
        <section className="hero-design" id="oben" lang="en" aria-labelledby="hero-title">
          <header className="hero-header" lang="de">
            <a className="hero-brand" href="#oben" aria-label="Reem’s Gallery & Café">
              Reem’s Gallery
              <span className="hero-ampersand" aria-hidden="true">&amp;</span>
              Café
            </a>
            <nav aria-label="Hauptnavigation">
              <a href="#oben" aria-current="page">Startseite</a>
              <a href="#bistro">Speisekarte</a>
              <a href="#ueber-uns">Über uns</a>
              <a href="#galerie">Galerie</a>
              <a href="tel:+493065856474">Reservieren</a>
            </nav>
            <a className="hero-book steam-cta" href="tel:+493065856474">Tisch reservieren<SteamWisps /></a>
          </header>
          <div className="hero-stage">
            <div className="hero-photo">
              <Image src="/images/terrace-wide.webp" alt="A café guest reading and drinking coffee on a sunny terrace" fill priority sizes="(max-width: 640px) 75vw, 42vw" />
            </div>
            <a className="hero-photo-postcard" href="#galerie">
              <span className="hero-postcard-art" aria-hidden="true" />
              Reem’s
            </a>
            <a className="hero-photo-seal" href="#bistro" aria-label="Freshly baked daily – Bistro">
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <path d="M40 3Q46 0 51 7Q60 3 63 12Q72 11 73 21Q81 25 77 34Q83 41 77 48Q81 56 73 61Q73 70 64 71Q60 80 51 76Q45 82 38 77Q30 82 24 74Q15 77 12 68Q4 67 5 58Q-2 52 3 44Q-2 36 4 30Q1 21 9 17Q10 8 19 9Q23 1 31 5Q36 0 40 3Z" fill="#ecd4ad" stroke="#fff8e8" strokeWidth="1.4" />
                <defs><path id="hero-seal-arc" d="M15 39a25 25 0 0 1 50 0" /></defs>
                <text className="hero-seal-top"><textPath href="#hero-seal-arc" startOffset="50%" textAnchor="middle">Freshly Baked</textPath></text>
                <path d="M23 47c0-7 8-12 17-12s17 5 17 12c0 5-8 7-17 7s-17-2-17-7Zm10-10 4 7m3-9 4 8m3-7 4 6" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
                <text x="40" y="68" textAnchor="middle">Daily</text>
              </svg>
            </a>
            <Image className="hero-photo-ornament" src="/images/left-coffee-ornament.webp" alt="" width={356} height={760} />
            <div className="hero-content" lang="de">
              <div className="hero-kicker" lang="en">
                <ArtisanOrnament />
                Artisan Café &amp; Art Space
              </div>
              <h1 id="hero-title">Wo Kunst auf<br /> Morgenkaffee<br /> trifft</h1>
              <p>Entdecke handwerklich zubereiteten Kaffee, frisches Gebäck und kreative Aromen in sonniger Atmosphäre.</p>
              <div className="hero-buttons">
                <a className="steam-cta" href="#bistro">Speisekarte<SteamWisps /></a>
                <a className="steam-cta" href="#galerie">Galerie besuchen<SteamWisps /></a>
              </div>
            </div>
            <HeroConveyor />
          </div>
          <div className="hero-peek">
            <p lang="en">peek-preview</p>
            <div className="hero-peek-cards">
              <a href="#galerie" aria-label="Galerie"><span className="hero-postcard-art" aria-hidden="true" /></a>
              <a href="#bistro" aria-label="Bistro"><Image src="/images/hero-croissant.webp" alt="" width={112} height={92} /></a>
              <a href="#besuch" aria-label="Besuch"><Image src="/images/terrace-wide.webp" alt="" width={112} height={92} /></a>
            </div>
          </div>
        </section>
        <BistroOrbitSection />
        <CafeStory instagram={instagram} />
        <CafeServices />
        <CafeGallery />
        <CafeReviews maps={maps} />
      </main>
      <CafeFooter instagram={instagram} maps={maps} />
    </>
  )
}
