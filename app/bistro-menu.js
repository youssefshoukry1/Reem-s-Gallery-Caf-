'use client'

import Image from 'next/image'
import { useState } from 'react'
import groups from './menu-data.json'
import './bistro-menu.css'

const euros = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
const format = (cents) => euros.format(cents / 100)

function MenuPhoto({ dish, large = false }) {
  return dish.image ? (
    <Image src={dish.image} alt={large ? dish.name : ''} fill
      sizes={large ? '(max-width: 760px) 75vw, 38vw' : '96px'} />
  ) : <span aria-hidden="true" className="bistro-photo-placeholder">Reem’s</span>
}

export default function BistroMenu({ menuUrl, sectionId = "bistro" }) {
  const [selection, setSelection] = useState({ group: 0, item: 0 })
  const group = groups[selection.group]
  const dish = group.items[selection.item]
  const firstThumbnail = Math.min(Math.max(0, selection.item - 1), Math.max(0, group.items.length - 4))
  const thumbnails = group.items.slice(firstThumbnail, firstThumbnail + 4)

  function showItem(item) {
    setSelection({ group: selection.group, item })
  }

  function move(direction) {
    setSelection(current => {
      const count = groups[current.group].items.length
      return { ...current, item: (current.item + direction + count) % count }
    })
  }

  return (
    <section id={sectionId} className="bistro-menu" lang="de" aria-labelledby="bistro-menu-heading">
      <div className="bistro-menu-inner">
        <div className="bistro-menu-bar">
          <h2 id="bistro-menu-heading">Speisekarte</h2>
          <div className="bistro-categories" role="group" aria-label="Kategorien">
            {groups.map(({ name }, index) => (
              <button type="button" key={name} aria-pressed={selection.group === index}
                onClick={() => setSelection({ group: index, item: 0 })}>{name}</button>
            ))}
          </div>
        </div>
        <div className="bistro-menu-display">
          <div className="bistro-menu-visual">
            <div className="bistro-menu-progress">
              <div className="bistro-menu-dots" role="group" aria-label={'Gerichte in ' + group.name}>
                {group.items.map((item, index) => (
                  <button key={item.id} type="button" aria-label={item.name}
                    aria-pressed={selection.item === index} onClick={() => showItem(index)} />
                ))}
              </div>
              <span><strong>{String(selection.item + 1).padStart(2, '0')}</strong>/{String(group.items.length).padStart(2, '0')}</span>
            </div>
            <svg className="bistro-menu-orbit" viewBox="0 0 540 500" fill="none" aria-hidden="true">
              <ellipse cx="275" cy="252" rx="125" ry="256" transform="rotate(43 275 252)" stroke="#aaa16e" strokeWidth="9" />
              <ellipse cx="280" cy="253" rx="165" ry="223" transform="rotate(39 280 253)" stroke="#b9b183" strokeWidth="3" />
              <path d="M102 220Q115 126 181 74M118 162Q86 141 94 110Q114 130 118 162ZM143 124Q172 89 211 92Q174 115 143 124ZM157 107Q143 77 159 54Q170 79 157 107ZM132 145Q160 124 184 129Q159 145 132 145ZM138 377Q88 349 84 298M102 345Q72 335 65 312Q92 318 102 345ZM114 358Q110 324 95 308Q91 334 114 358ZM416 365l31 10m-35 1 21 13m-30-5 15 19m-25-13 7 22m-18-17 1 22M404 110l20-18m-12 27 27-11m-21 20 30-3m-35 12 23 3" stroke="#ac8c63" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <div className="bistro-menu-plate"><MenuPhoto dish={dish} large /></div>
          </div>
          <div className="bistro-menu-detail">
            <div aria-live="polite" aria-atomic="true" className="bistro-menu-item">
              <p className="bistro-menu-category">{group.name}</p>
              <div className="bistro-menu-item-heading">
                <h3>{dish.name}</h3>
                <span className="bistro-menu-price">{format(dish.price)}</span>
              </div>
              {dish.description && <p className="bistro-menu-description">{dish.description}</p>}
              {dish.ingredients && <p className="bistro-menu-ingredients">Zutaten: {dish.ingredients}</p>}
              {dish.deposit > 0 && <p className="bistro-menu-description">Zzgl. {format(dish.deposit)} Pfand</p>}
            </div>
            <div className="bistro-menu-strip" role="group" aria-label="Gerichte durchblättern">
              <button type="button" className="bistro-menu-arrow" aria-label="Vorheriges Gericht" onClick={() => move(-1)} disabled={group.items.length < 2}>‹</button>
              <div className="bistro-menu-thumbnails">
                {thumbnails.map((item, index) => (
                  <button key={item.id} type="button" aria-label={item.name} aria-pressed={item.id === dish.id}
                    onClick={() => showItem(firstThumbnail + index)}>
                    <span className="bistro-menu-thumb"><MenuPhoto dish={item} /></span>
                    <span>{format(item.price)}</span>
                  </button>
                ))}
              </div>
              <button type="button" className="bistro-menu-arrow" aria-label="Nächstes Gericht" onClick={() => move(1)} disabled={group.items.length < 2}>›</button>
            </div>
            <a className="bistro-menu-source" href={menuUrl}>Angebot und Preise auf Wolt</a>
          </div>
        </div>
      </div>
    </section>
  )
}