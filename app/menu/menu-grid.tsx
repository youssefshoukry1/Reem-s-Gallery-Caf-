'use client'

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Image from 'next/image'
import groups from '../menu-data.json'
import { coffeeGroups } from './coffee-menu'

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
const formatPrice = (cents: number) => euro.format(cents / 100)
const menuGroups = [...groups, ...coffeeGroups]
const items = menuGroups.flatMap(group => group.items.map(item => ({
  ...item,
  category: group.name,
  secondPrice: 'secondPrice' in item && typeof item.secondPrice === 'number' ? item.secondPrice : undefined,
})))
const hdImage = (image: string) => image.replace('/menu/', '/menu-hd/')

function itemPrice(item: (typeof items)[number]) {
  if (item.price === null) return 'Preis vor Ort'
  const price = formatPrice(item.price)
  return item.secondPrice === undefined ? price : `${price} / ${formatPrice(item.secondPrice)}`
}

function MenuItemImage({ item, detail = false }: { item: (typeof items)[number]; detail?: boolean }) {
  const coffee = item.image.startsWith('/images/menu-coffee/')
  return (
    <Image
      className={coffee ? 'menu-coffee-photo' : undefined}
      src={hdImage(item.image)}
      alt={detail ? item.name : ''}
      width={coffee ? 358 : 1700}
      height={coffee ? 177 : 956}
      loading={detail ? 'eager' : undefined}
    />
  )
}

function genieFrames(grid: HTMLElement, target: DOMRect, fullHeight = false): Keyframe[] {
  const bounds = grid.getBoundingClientRect()
  const x = target.left + target.width / 2 - bounds.left
  const y = target.top + target.height / 2 - bounds.top
  // Curve the part of the grid the visitor can see, even in very long categories.
  const height = fullHeight ? bounds.height : Math.min(bounds.height, Math.max(160, window.innerHeight - bounds.top + 64))
  const rows = [0, .15, .33, .55, .78, 1]
  const funnel = [1, .94, .77, .48, .18, 0]
  const center = Math.max(0, Math.min(bounds.width, x))
  const neck = Math.min(target.width * .55, bounds.width)
  const neckLeft = Math.max(0, Math.min(bounds.width - neck, center - neck / 2))

  function outline(curve: number) {
    const right = rows.map((row, index) => {
      const edge = bounds.width + (neckLeft + neck - bounds.width) * funnel[index] * curve
      return `${edge}px ${row * height}px`
    })
    const left = rows.map((row, index) => `${neckLeft * funnel[index] * curve}px ${row * height}px`).reverse()
    return `polygon(${[...right, ...left].join(', ')})`
  }

  return [
    { clipPath: outline(0), transform: 'translate(0, 0) scale(1)', opacity: 1 },
    { clipPath: outline(1), transform: `translate(${x * .17}px, ${y * .75}px) scale(.83, .54)`, opacity: 1, offset: .58 },
    { clipPath: outline(1), transform: `translate(${x}px, ${y}px) scale(.001)`, opacity: 0 },
  ]
}

export default function MenuGrid() {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<(typeof items)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const dishBadge = useRef<Element | null>(null)
  const dialogAnimation = useRef<Animation | null>(null)
  const closingDialog = useRef(false)
  const results = useRef<HTMLDivElement>(null)
  const transition = useRef<Animation | null>(null)
  const search = query.trim().toLocaleLowerCase('de')
  const visible = items.filter(item => (!category || item.category === category) && item.name.toLocaleLowerCase('de').includes(search))

  useEffect(() => () => {
    transition.current?.cancel()
    dialogAnimation.current?.cancel()
  }, [])

  function openDish(item: (typeof items)[number], trigger: HTMLButtonElement) {
    const modal = dialog.current
    if (!modal || modal.open) return

    const badge = trigger.querySelector('.menu-item-plus') ?? trigger
    dishBadge.current = badge
    const target = badge.getBoundingClientRect()
    flushSync(() => setSelected(item))
    modal.showModal()
    if (!modal.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    dialogAnimation.current?.cancel()
    dialogAnimation.current = modal.animate(genieFrames(modal, target, true), {
      duration: 580,
      easing: 'cubic-bezier(.45, 0, .65, 1)',
      direction: 'reverse',
    })
  }

  async function closeDish() {
    const modal = dialog.current
    const badge = dishBadge.current
    if (!modal?.open || closingDialog.current) return

    dialogAnimation.current?.cancel()
    if (!badge?.isConnected || !modal.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      modal.close()
      return
    }

    closingDialog.current = true
    const collapse = modal.animate(genieFrames(modal, badge.getBoundingClientRect(), true), {
      duration: 440,
      easing: 'cubic-bezier(.45, 0, .65, 1)',
      fill: 'forwards',
    })
    dialogAnimation.current = collapse
    try {
      await collapse.finished
      modal.close()
    } catch {
      return
    } finally {
      collapse.cancel()
      dialogAnimation.current = null
      closingDialog.current = false
    }
  }

  async function selectCategory(next: string, badge: HTMLButtonElement) {
    transition.current?.cancel()
    transition.current = null
    const grid = results.current
    if (next === category) return
    if (!grid?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCategory(next)
      return
    }

    const collapse = grid.animate(genieFrames(grid, badge.getBoundingClientRect()), { duration: 440, easing: 'cubic-bezier(.45, 0, .65, 1)', fill: 'forwards' })
    transition.current = collapse
    try {
      await collapse.finished
    } catch {
      return
    }
    if (transition.current !== collapse) return

    collapse.cancel()
    flushSync(() => setCategory(next))
    const expand = grid.animate(genieFrames(grid, badge.getBoundingClientRect()), { duration: 520, easing: 'cubic-bezier(.45, 0, .65, 1)', direction: 'reverse' })
    transition.current = expand
    expand.onfinish = () => {
      if (transition.current === expand) transition.current = null
    }
  }

  return (
    <>
      <div className="menu-grid-controls">
        <div className="menu-grid-filters" role="group" aria-label="Kategorien">
          <button type="button" aria-pressed={!category} onClick={event => void selectCategory('', event.currentTarget)}>Alle Kategorien</button>
          {menuGroups.map(group => (
            <button type="button" key={group.name} aria-pressed={category === group.name} onClick={event => void selectCategory(group.name, event.currentTarget)}>{group.name}</button>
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
      <div className="menu-grid-results" ref={results}>
        {visible.length ? (
          <ul className="menu-photo-grid">
            {visible.map(item => (
              <li key={item.id}>
                <button className="menu-item-button" type="button" aria-haspopup="dialog" onClick={event => openDish(item, event.currentTarget)}>
                  <span className="menu-image-surface">
                    <MenuItemImage item={item} />
                  </span>
                  <span className="menu-item-summary">
                    <span className="menu-item-name">{item.name}</span>
                    {item.description && <span className="menu-item-preview">{item.description}</span>}
                    <strong>{itemPrice(item)}</strong>
                    {item.deposit > 0 && <small>zzgl. {formatPrice(item.deposit)} Pfand</small>}
                    <span className="menu-item-plus" aria-hidden="true">+</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : <p role="status">Keine passenden Einträge gefunden.</p>}
      </div>
      <dialog
        ref={dialog}
        className="menu-item-dialog"
        aria-labelledby="menu-item-title"
        onClick={event => {
          if (event.target === event.currentTarget) void closeDish()
        }}
        onCancel={event => {
          event.preventDefault()
          void closeDish()
        }}
      >
        <div className="menu-item-dialog-content">
          <form method="dialog" onSubmit={event => {
            event.preventDefault()
            void closeDish()
          }}>
            <button type="submit" className="menu-item-close" aria-label="Schließen" autoFocus>×</button>
          </form>
          {selected && (
            <>
              <div className="menu-image-surface">
                <MenuItemImage item={selected} detail />
              </div>
              <div className="menu-item-details">
                <h2 id="menu-item-title">{selected.name}</h2>
                <p className="menu-item-price">
                  {itemPrice(selected)}
                  {selected.deposit > 0 && <small> · zzgl. {formatPrice(selected.deposit)} Pfand</small>}
                </p>
                {selected.description && <p className="menu-item-description">{selected.description}</p>}
                <p><span className="menu-item-category">{selected.category}</span></p>
                <section className="menu-item-ingredients">
                  <h3>Detaillierte Informationen</h3>
                  <p><strong>Zutaten:</strong> {selected.ingredients || (selected.category === 'Getränke' ? 'Siehe Flaschenetikett.' : 'Bitte fragen Sie unser Team nach den Zutaten.')}</p>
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
