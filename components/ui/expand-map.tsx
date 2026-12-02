'use client'

import { useId, useState, type ReactNode } from 'react'
import './expand-map.css'

export function LocationMap({ children, maps, address }: { children: ReactNode; maps: string; address: string }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()

  return (
    <div className="expand-map" data-expanded={expanded}>
      <button
        className="expand-map-trigger"
        type="button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded(!expanded)}
      >
        <span className="expand-map-art" aria-hidden="true">{children}</span>
        <span className="expand-map-toggle">{expanded ? 'Karte verkleinern' : 'Karte vergrößern'}</span>
      </button>
      <div className="expand-map-details" id={detailsId} inert={!expanded}>
        <div>
          <span>{address}</span>
          <a href={maps}>Route planen <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  )
}
