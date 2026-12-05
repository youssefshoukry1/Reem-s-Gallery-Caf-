import Link from 'next/link'
import SteamWisps from '../../components/ui/steam-wisps'
import MenuGrid from './menu-grid'
import './menu-grid.css'

export const metadata = {
  title: 'Speisekarte | Reem’s Gallery & Café',
  description: 'Kaffee, Kuchen, Croissants, Panini und mehr bei Reem’s am Klausenerplatz in Berlin-Charlottenburg.'
}

export default function MenuPage() {
  return (
    <main className="reems-full-menu" lang="de">
      <div className="menu-ornaments" aria-hidden="true"><span /><span /></div>
      <div className="reems-full-menu-inner">
        <div className="hero-buttons menu-back">
          <Link className="steam-cta" href="/">
            <span className="steam-cta-arrow" aria-hidden="true">←</span> Zur Startseite
            <SteamWisps />
          </Link>
        </div>
        <header className="menu-page-header">
          <div className="menu-wordmark">Reem’s Gallery <span>&amp; Café</span></div>
          <h1>Unsere Speisekarte</h1>
          <p>Zum Nachmittagskaffee passt ein Stück Obsttorte oder Karottenkuchen. Wer es herzhaft mag, findet Panini, Toast und Salate.</p>
        </header>
        <MenuGrid />
      </div>
    </main>
  )
}
