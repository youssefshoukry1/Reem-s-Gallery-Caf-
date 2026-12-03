'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import groups from '../menu-data.json'

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
const formatPrice = (cents: number) => euro.format(cents / 100)
const items = groups.flatMap(group => group.items.map(item => ({ ...item, category: group.name })))
const hdImage = (image: string) => image.replace('/menu/', '/menu-hd/')

export default function MenuGrid() {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<(typeof items)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const search = query.trim().toLocaleLowerCase('de')
  const visible = items.filter(item => (!category || item.category === category) && item.name.toLocaleLowerCase('de').includes(search))

  return (
    <>
      <div className="menu-grid-controls">
        <div className="menu-grid-filters" role="group" aria-label="Kategorien">
          <button type="button" aria-pressed={!category} onClick={() => setCategory('')}>Alle Kategorien</button>
          {groups.map(group => (
            <button type="button" key={group.name} aria-pressed={category === group.name} onClick={() => setCategory(group.name)}>{group.name}</button>
          ))}
        </div>
        <label className="menu-grid-search">
          <input type="search" aria-label="Speisekarte durchsuchen" placeholder="Suchen" value={query} onChange={event => setQuery(event.target.value)} />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
        </label>
      </div>
      {visible.length ? (
        <ul className="menu-photo-grid">
          {visible.map(item => (
            <li key={item.id}>
              <button className="menu-item-button" type="button" aria-haspopup="dialog" onClick={() => {
                setSelected(item)
                dialog.current?.showModal()
              }}>
                <span className="menu-image-surface">
                  <Image src={hdImage(item.image)} alt="" width={1700} height={956} />
                </span>
                <span className="menu-item-summary">
                  <span>{item.name}</span>
                  <strong>{formatPrice(item.price)}</strong>
                  {item.deposit > 0 && <small>zzgl. {formatPrice(item.deposit)} Pfand</small>}
                  <span className="menu-item-plus" aria-hidden="true">+</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : <p role="status">Keine passenden Einträge gefunden.</p>}
      <dialog ref={dialog} className="menu-item-dialog" aria-labelledby="menu-item-title" onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}>
        <div className="menu-item-dialog-content">
          <form method="dialog">
            <button type="submit" className="menu-item-close" aria-label="Schließen" autoFocus>×</button>
          </form>
          {selected && (
            <>
              <div className="menu-image-surface">
                <Image src={hdImage(selected.image)} alt={selected.name} width={1700} height={956} loading="eager" />
              </div>
              <div className="menu-item-details">
                <h2 id="menu-item-title">{selected.name}</h2>
                <p className="menu-item-price">
                  {formatPrice(selected.price)}
                  {selected.deposit > 0 && <small> · zzgl. {formatPrice(selected.deposit)} Pfand</small>}
                </p>
                <p className="menu-item-description">{selected.description}</p>
                <p><span className="menu-item-category">{selected.category}</span></p>
                <section className="menu-item-ingredients">
                  <h3>Detaillierte Informationen</h3>
                  <p><strong>Zutaten:</strong> {selected.ingredients || (selected.category === 'Getränke' ? 'Siehe Flaschenetikett.' : 'Unser Team gibt gern Auskunft zu den Zutaten.')}</p>
                </section>
                {['Salate', 'Panini', 'Toast'].includes(selected.category) && (
                  <a className="menu-item-order" href="https://wolt.com/de/deu/berlin/restaurant/reems-gallery-bistro-caf">Über Wolt bestellen</a>
                )}
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
