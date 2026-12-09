import SteamWisps from '../components/ui/steam-wisps'
import Image from 'next/image'
import CafeDividerWaves from './cafe-divider-waves'
import './cafe-story.css'

function SteamDivider() {
  return (
    <div className="cafe-steam" aria-hidden="true">
      <svg className="cafe-steam-lines" viewBox="0 0 1200 90" preserveAspectRatio="none" fill="none">
        <CafeDividerWaves />
        <g className="cafe-steam-wisps">
          <path d="M575 76c-11-11-7-18 3-26 10-9 13-20 2-32M600 77c-10-13-7-23 4-33 12-11 12-23 1-34M625 75c-10-11-8-18 1-27 7-8 8-16 1-24" />
        </g>
      </svg>
    </div>
  )
}

function StoryBranch({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 130 180" fill="none" aria-hidden="true">
      <path d="M34 174C42 137 64 90 48 12M40 150q-26-5-35-26q21 2 35 26Zm8-19q24-7 39-32q-27 4-39 32Zm7-24Q26 102 15 72q26 8 40 35Zm2-19q26-8 39-33q-25 6-39 33Zm0-18Q26 50 22 31q24 10 35 39Zm-1-20Q61 23 80 8q-6 23-24 42Zm-6-13Q43 24 45 4q10 10 5 33Z"
        stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const features = [
  { label: 'Kuchen & Gebäck', image: 'rolling-pin-hd.webp' },
  { label: 'Spezialitätenkaffee', image: 'feature-2.webp' },
  { label: 'Wechselnde Ausstellungen', image: 'feature-3.webp' }
]

export default function CafeStory({ instagram }: { instagram: string }) {
  return (
    <section className="cafe-story" id="ueber-uns" lang="de" aria-labelledby="cafe-story-title">
        <SteamDivider />
        <svg className="story-photo-clip" width="0" height="0" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="story-photo-wave" clipPathUnits="objectBoundingBox">
              <path d="M0 .015C.18 .015 .18 .048 .37 .048S.56 .004 .75 .004 .91 .019 1 .019V.981C.91 .981 .94 .996 .75 .996S.56 .952 .37 .952 .18 .985 0 .985Z" />
            </clipPath>
          </defs>
        </svg>
      <figure className="story-photo">
        <Image src="/images/story-terrace-guests.webp" alt="Zwei Gäste trinken Kaffee auf einer sonnigen Terrasse"
          fill sizes="(max-width: 860px) 100vw, 45vw" />
      </figure>
        <StoryBranch className="story-branch story-branch-top" />
        <div className="story-inner">
          <div className="story-visual">
          </div>
          <div className="story-copy">
            <h2 id="cafe-story-title">Ein Café und eine Galerie im Kiez</h2>
            <p>Reem verbindet am Klausenerplatz zwei Dinge, für die man sich gern Zeit nimmt: einen guten Kaffee und den Blick auf ein Kunstwerk. Wer zum Frühstück oder nachmittags auf ein Stück Kuchen vorbeikommt, kann dabei auch die Kunst an den Wänden entdecken.</p>
            <div className="story-card">
              <div className="story-features">
                {features.map(({ label, image }, index) => {
                  const content = (
                    <>
                      <div className="story-feature-art">
                        <Image src={'/images/story/' + image} alt="" width={480} height={480} sizes="(max-width: 600px) 85px, 136px" />
                        {index === 2 && (
                          <svg className="story-paintbrush" viewBox="0 0 100 100" aria-hidden="true">
                            <g transform="rotate(34 22 65)" stroke="#89683c" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 66 21 95Q22.5 99 24 95L25 66Z" fill="#dcc191"/>
                              <path d="M20 65h5v6h-5z" fill="#eee1bf"/>
                              <path d="M20 65c-4-5-2-9 3-15 0 5 7 9 2 15z" fill="#ba9865"/>
                              <path d="M22 63q-1-3 1-7m0 18v18" fill="none" strokeWidth=".6"/>
                            </g>
                          </svg>
                        )}
                      </div>
                      <span>{label}</span>
                    </>
                  )
                  return index === 2
                    ? <a className="story-feature" key={label} href={instagram}>{content}</a>
                    : <div className="story-feature" key={label}>{content}</div>
                })}
              </div>
              <a className="story-book steam-cta" href="tel:+493065856474">Tisch reservieren<SteamWisps /></a>
            </div>
          </div>
        </div>
        <StoryBranch className="story-branch story-branch-end" />
    </section>
  )
}
