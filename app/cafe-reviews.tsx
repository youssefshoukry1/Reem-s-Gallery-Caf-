import SteamWisps from '../components/ui/steam-wisps'
import CircularTestimonials from '../components/ui/circular-testimonials'
import { LocationMap } from '../components/ui/expand-map'
import './cafe-reviews.css'

const reviewThemes = [
  { title: 'Ambiente', text: 'Gäste loben die Atmosphäre und nehmen sich hier gerne Zeit für eine Pause.', stamp: 'coffee' },
  { title: 'Essen & Kaffee', text: 'In den Bewertungen kommen der Geschmack und die frischen Zutaten besonders gut an.', stamp: 'brush' },
  { title: 'Gastfreundschaft', text: 'Gäste beschreiben das Team als herzlich und aufmerksam.', stamp: 'door' },
] as const

const stampPaths = {
  coffee: 'M6 17c0 3 2 6 6 6s6-3 6-6v-4H6zm12-3h2a2 2 0 0 1 0 4h-2M3 25h20M10 10q3-2 0-5m5 5q3-2 0-5',
  brush: 'm9 20 3 3L26 5q1-2-1-2L9 20Zm0 0c-4-1-5 3-6 7 4 0 8-1 9-4',
  door: 'M5 26V13a10 10 0 0 1 20 0v13H5Zm4 0V13a6 6 0 0 1 12 0v13m-8 0v-8h4v8M3 26h24M12 12h6m-3-3v6',
}

const mapIconPaths = {
  palace: 'M1 6 9 1l8 5H1Zm2 2v6m4-6v6m4-6v6m4-6v6M2 16h14',
  cafe: 'M3 7h10v3a5 5 0 0 1-10 0V7Zm10 1h2a1.5 1.5 0 0 1 0 3h-2M1 16h16M6 5c2-1-1-2 0-4m4 4c2-1-1-2 0-4',
  street: 'M2 16 6 2m10 14L12 2M9 3v2m0 3v2m0 3v2',
  square: 'M9 1C5 1 3 5 5 7c-3 1-2 4 0 4h8c2 0 3-3 0-4 2-2 0-6-4-6Zm0 8v7m-5 0h10',
  buildings: 'M2 16V4h8v12m0-9h6v9M1 16h16M5 7h2M5 10h2m-2 3h2m5-3h2m-2 3h2',
}

function MapIcon({ type, x, y }: { type: keyof typeof mapIconPaths; x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d={mapIconPaths[type]}
      fill="none"
      stroke="#826247"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

function ReviewCorner({ side }: { side: 'left' | 'right' }) {
  return (
    <svg className={`review-corner review-corner--${side}`} viewBox="0 0 220 170" fill="none" aria-hidden="true">
      <g className="review-corner-branch">
        <path d="M3 9C22 27 39 49 50 76c11 27 24 54 50 78M22 29C38 21 54 16 73 15M40 55C28 58 21 68 18 79M51 79c15-3 31-2 49 7M65 109c-4 9-5 19-3 29M76 129c12-2 26 2 41 12" />
        <path d="M23 28C32 15 54 10 75 14 63 25 43 31 23 28ZM30 40C26 49 13 57 11 74 7 58 13 44 30 40ZM43 56C55 42 76 44 90 52 74 60 57 63 43 56ZM53 82C47 91 36 104 40 121 51 112 55 97 53 82ZM54 81C70 73 90 78 105 91 85 93 67 88 54 81ZM68 113C75 113 91 111 110 122 92 125 78 121 68 113ZM77 129C76 142 79 151 90 163 92 148 86 136 77 129Z" />
        <path d="m25 27 41-11M28 42 14 65m31-9 36-4M52 86l-10 29m15-33 40 7m-26 25 31 7m-24 10 10 24" opacity=".55" />
        <ellipse cx="17" cy="84" rx="6" ry="9" transform="rotate(23 17 84)" />
        <ellipse cx="62" cy="141" rx="5.5" ry="8" transform="rotate(-12 62 141)" />
        <ellipse cx="119" cy="142" rx="7" ry="5" transform="rotate(23 119 142)" />
      </g>
      <g className="review-corner-cup">
        <ellipse cx="170" cy="55" rx="25" ry="7.5" />
        <path d="M145 55c1 19 9 32 24 32s24-13 26-32m-48 3c7-5 37-5 46 0m-38 14c2 4 5 8 9 10m30-20c17-7 22 12-6 17m7-12c10-3 11 5-4 8M151 81c-12 2-20 5-20 10 0 7 18 13 39 13 22 0 39-6 39-13 0-4-9-8-19-10m-46 9c5 6 17 8 26 8 12 0 22-2 28-7" />
        <path d="M164 43c5-6 3-9-1-14s-4-9 0-14m9 27c5-7 4-11 0-16-3-4-4-7-1-12m9 28c4-5 4-8 1-12s-4-7-1-11" opacity=".72" />
      </g>
    </svg>
  )
}

export default function CafeReviews({ maps }: { maps: string }) {
  return (
    <section className="cafe-reviews" aria-labelledby="reviews-title">
      <ReviewCorner side="left" />
      <ReviewCorner side="right" />
      <h2 id="reviews-title">Was unsere Gäste sagen</h2>
      <CircularTestimonials items={reviewThemes.map(({ title, text, stamp }) => ({
        id: stamp,
        content: (
          <article className="review-postcard">
            <div className="review-message">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <div className="review-postage" aria-hidden="true">
              <svg className="review-postmark" viewBox="0 0 64 28" fill="none">
                <path d="M1 4c12-10 18 10 33 0s18 10 29 0M1 11c12-10 18 10 33 0s18 10 29 0M1 18c12-10 18 10 33 0s18 10 29 0M1 25c12-10 18 10 33 0s18 10 29 0" />
              </svg>
              <div className={`review-stamp review-stamp--${stamp}`}>
                <svg viewBox="0 0 30 30" fill="none"><path d={stampPaths[stamp]} /></svg>
              </div>
              <span className="review-address-lines" />
            </div>
          </article>
        ),
      }))} />
      <p className="review-source">
        <a href="https://coolibri.de/restaurant/reems-gallery-cafe-berlin/bewertungen/">
          Gästebewertungen lesen
          <span aria-hidden="true">↗</span>
        </a>
      </p>

      <div className="review-visit" id="besuch">
        <div className="review-visit-copy">
          <h3>Besuch am Klausenerplatz</h3>
          <address>Klausenerplatz 21, 14059 Berlin</address>
          <p>Nach einem Spaziergang am Schloss Charlottenburg auf einen Kaffee am Klausenerplatz.</p>
          <a className="review-hours" href={maps}>Öffnungszeiten auf Google Maps</a>
          <a className="review-reservation steam-cta" href="tel:+493065856474">Tisch reservieren<SteamWisps /></a>
        </div>
        <LocationMap maps={maps} address="Klausenerplatz 21, 14059 Berlin">
          <svg viewBox="0 0 420 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="420" height="240" fill="#dfceac" />
            <path d="M0 0h110L75 61 24 68 0 47Zm102 78 53-26 44 14 29-20 15 13-38 34-65 12ZM300 0l38 20 18 48-40 8-22-21-46 5 10-34ZM5 180l37-26 23 10 13 34-35 42H0Zm182 60 7-44 66-19 57 20 12 43Zm158-134 36-32 39 15v55l-31 13-24-25z" fill="#889077" />
            <path d="m55 102 29-7 12 29-29 17zm222 41 38-20 19 29-36 19zm107 37 36-5v42l-20 4z" fill="#b7795e" />
            <path className="expand-map-road" pathLength={1} d="M-10 34 83 66l110 24 100 48 137 6M-10 139l104-13 107-1 71-25 158-28M51-10 41 93 76 171 122 250M266-10l-39 99-21 75-64 86M365-10l-26 102 20 72 64 72M-10 206l117-20 103-12 94 13 126 36" fill="none" stroke="#fff9e9" strokeWidth="5" />
            <path className="expand-map-road" pathLength={1} d="M-5 90l49 9 40-12 22-65M121-5l29 62 30 17 20 53m-92 113 20-54-12-58m155-29 23-45 38-11m-65 61 5 54 28 31 14 51m43-76 64-14" fill="none" stroke="#fff9e9" strokeWidth="2" />
            <path d="M210 59a21 21 0 0 0-21 21c0 13 21 39 21 39s21-26 21-39a21 21 0 0 0-21-21Z" fill="#ac6447" />
            <circle cx="210" cy="80" r="8" fill="#fff5df" />
            <g className="expand-map-overview">
              <rect x="128" y="126" width="164" height="26" rx="4" fill="#f3e7d0" />
              <text x="210" y="145" textAnchor="middle" fill="#31251b" fontSize="19" fontFamily="Georgia, serif">Charlottenburg</text>
            </g>
            <g className="expand-map-labels" textAnchor="middle" fontFamily="Georgia, serif" fill="#392e24">
              <g className="expand-map-label">
                <rect x="224" y="19" width="159" height="25" rx="5" fill="#fcf5e5" />
                <MapIcon type="palace" x={230} y={22} />
                <text x="315" y="35" fontSize="11.5">Schloss Charlottenburg</text>
              </g>
              <g className="expand-map-label">
                <rect x="59" y="56" width="122" height="23" rx="4" fill="#fcf5e5" />
                <MapIcon type="street" x={64} y={59} />
                <text x="130" y="71.5" fontSize="11.5">Spandauer Damm</text>
              </g>
              <g className="expand-map-label">
                <rect x="126" y="125" width="179" height="27" rx="5" fill="#fdf6e8" stroke="#bc8e69" />
                <MapIcon type="cafe" x={134} y={130} />
                <text x="227" y="142" fontSize="13" fontWeight="700">Reem’s Gallery &amp; Café</text>
              </g>
              <g className="expand-map-label">
                <rect x="75" y="177" width="117" height="24" rx="4" fill="#fcf5e5" />
                <MapIcon type="square" x={80} y={180} />
                <text x="145" y="193" fontSize="12">Klausenerplatz</text>
              </g>
              <g className="expand-map-label">
                <rect x="264" y="161" width="104" height="23" rx="4" fill="#fcf5e5" />
                <MapIcon type="buildings" x={269} y={164} />
                <text x="326" y="176.5" fontSize="11.5">Schloßstraße</text>
              </g>
            </g>
          </svg>
        </LocationMap>
      </div>
    </section>
  )
}
