import SteamWisps from '../components/ui/steam-wisps'
﻿import Image from 'next/image'
import './cafe-gallery.css'
import GalleryTransition from './gallery-transition'

const artworks = [
  { title: 'Madre Tierra de Mariposas', image: 'mariposas', height: 853 },
  { title: 'Mycelium II', image: 'mycelium', height: 853 },
  { title: 'La Pelea con el Taita', image: 'taita', height: 862 },
]

function GalleryArtwork({ work, featured = false }: { work: typeof artworks[number]; featured?: boolean }) {
  return (
    <figure className={featured ? 'gallery-artwork gallery-artwork--featured' : 'gallery-artwork'}>
      <div className="gallery-frame">
        <Image src={`/images/gallery-maira-${work.image}.webp`} width={850} height={work.height} alt={work.title} />
      </div>
      <figcaption className="gallery-caption">
        <strong>Maïra Maravillosa</strong>
        <span>{work.title}</span>
      </figcaption>
    </figure>
  )
}

export default function CafeGallery({ instagram }: { instagram: string }) {
  const [featured, ...wallArtworks] = artworks

  return (
    <section className="cafe-gallery" id="galerie" aria-labelledby="gallery-title">
      <GalleryTransition />
      <div className="gallery-display">
        <GalleryArtwork work={featured} featured />
        <div className="gallery-curator">
          <h2 id="gallery-title">In der Galerie</h2>
          <p className="gallery-intro">Drei Werke von Maïra Maravillosa geben einen Einblick in unser Ausstellungsprogramm. Termine für Ausstellungen und Vernissagen gibt es <a href={instagram}>auf Instagram</a>.</p>
          <a className="gallery-cta steam-cta" href="https://www.mairamaravillosa.com/mairamaravillos/artworks/organicabstract">Mehr von Maïra Maravillosa<SteamWisps /></a>
          <div className="gallery-wall" id="kunstwerke">
            {wallArtworks.map((work) => <GalleryArtwork key={work.image} work={work} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
