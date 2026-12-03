import SteamWisps from '../components/ui/steam-wisps'
import Image from 'next/image'
import './cafe-footer.css'

const navigation = [
  ['Startseite', '#oben'],
  ['Speisekarte', '/menu'],
  ['Über uns', '#cafe-story-title'],
  ['Kunstgalerie', '#galerie'],
  ['Bewertungen', '#reviews-title'],
] as const

const icons = {
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm1-5h.1',
  reviews: 'M20 12a8 8 0 1 1-2-5.3M20 12h-8m8 0v1a7 7 0 0 1-2 4.8',
  map: 'm2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3V6Zm6-3v15m8-12v15',
  phone: 'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 2-3 2-4 2A17 17 0 0 1 3 7c0-1 0-4 2-4Z',
}

export default function CafeFooter({ instagram, maps }: { instagram: string; maps: string }) {
  const shortcuts = [
    { label: 'Instagram', href: instagram, icon: 'instagram' },
    { label: 'Gästebewertungen', href: '#reviews-title', icon: 'reviews' },
    { label: 'Google Maps', href: maps, icon: 'map' },
    { label: 'Telefon', href: 'tel:+493065856474', icon: 'phone' },
  ] as const

  return (
    <footer className="cafe-footer">
      <div className="footer-inner">
        <div className="footer-ornament" aria-hidden="true">
          <Image src="/images/footer-olive-branch.webp" alt="" width={480} height={218} />
        </div>

        <div className="footer-columns">
          <div className="footer-brand">
            <a className="footer-wordmark" href="#oben">Reem’s<span>Gallery &amp; Café</span></a>
            <p>Kunst, Kaffee &amp; Genuss<br />am Klausenerplatz</p>
            <div className="footer-shortcuts">
              {shortcuts.map(({ label, href, icon }) => (
                <a href={href} key={icon} aria-label={label}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={icons[icon]} /></svg>
                </a>
              ))}
            </div>
          </div>

          <nav aria-labelledby="footer-discover">
            <h2 id="footer-discover">Entdecken</h2>
            <ul>
              {navigation.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </nav>

          <div>
            <h2>Besuch &amp; Öffnungszeiten</h2>
            <address>Klausenerplatz 21<br />14059 Berlin</address>
            <p><a href={maps}>Öffnungszeiten auf Google Maps ↗</a></p>
            <p><a href="tel:+493065856474">Tel. 030 6585 6474</a></p>
          </div>

          <div>
            <h2>Ausstellungen &amp; Einladungen</h2>
            <p>Neuigkeiten zu Vernissagen, Ausstellungen und saisonalen Angeboten.</p>
            <a className="footer-news steam-cta" href={instagram}>Auf Instagram folgen <span className="steam-cta-arrow" aria-hidden="true">↗</span><SteamWisps /></a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Reem’s Gallery &amp; Café</p>
        </div>
      </div>
    </footer>
  )
}
