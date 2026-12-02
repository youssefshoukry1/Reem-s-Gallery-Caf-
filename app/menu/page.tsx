import MenuGrid from './menu-grid'
import './menu-grid.css'

export const metadata = {
  title: 'Speisekarte | Reem’s Gallery & Café',
  description: 'Entdecken Sie die Speisekarte von Reem’s Gallery & Café in Berlin.'
}

export default function MenuPage() {
  return (
    <main className="reems-full-menu" lang="de">
      <div className="reems-full-menu-inner">
        <header className="menu-page-header">
          <h1>Unsere Speisekarte</h1>
          <p>Hausgemacht &amp; Frisch · Berlin-Charlottenburg</p>
        </header>
        <MenuGrid />
        <a href="https://wolt.com/de/deu/berlin/restaurant/reems-gallery-bistro-caf">Onlineangebot und Preise auf Wolt</a>
      </div>
    </main>
  )
}
