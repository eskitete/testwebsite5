import React from 'react'

type Props = {
  q: string
  beds: string
  baths: string
  type: string
  sort: string
  max: string
  onChange: (updates: Partial<Record<'q'|'beds'|'baths'|'type'|'sort'|'max', string>>) => void
}

export const FilterBar: React.FC<Props> = ({ q, beds, baths, type, sort, max, onChange }) => {
  return (
    <form className="grid grid-cols-2 md:grid-cols-12 gap-2 bg-white p-3 rounded-lg ring-1 ring-black/5" aria-label="Filters">
      <input aria-label="City or ZIP" className="col-span-2 md:col-span-4 rounded border border-black/10 px-3 py-2 text-sm" placeholder="City or ZIP" value={q} onChange={(e) => onChange({ q: e.target.value })} />
      <input aria-label="Beds" className="col-span-1 md:col-span-2 rounded border border-black/10 px-3 py-2 text-sm" placeholder="Beds" inputMode="numeric" value={beds} onChange={(e) => onChange({ beds: e.target.value })} />
      <input aria-label="Baths" className="col-span-1 md:col-span-2 rounded border border-black/10 px-3 py-2 text-sm" placeholder="Baths" inputMode="numeric" value={baths} onChange={(e) => onChange({ baths: e.target.value })} />
      <select aria-label="Type" className="col-span-1 md:col-span-2 rounded border border-black/10 px-3 py-2 text-sm" value={type} onChange={(e) => onChange({ type: e.target.value })}>
        <option value="">Any Type</option>
        <option>House</option>
        <option>Condo</option>
        <option>Townhome</option>
        <option>Land</option>
      </select>
      <input aria-label="Max Price" className="col-span-1 md:col-span-2 rounded border border-black/10 px-3 py-2 text-sm" placeholder="Max Price" inputMode="numeric" value={max} onChange={(e) => onChange({ max: e.target.value })} />
      <select aria-label="Sort" className="col-span-2 md:col-span-2 rounded border border-black/10 px-3 py-2 text-sm" value={sort} onChange={(e) => onChange({ sort: e.target.value })}>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="beds-desc">Beds: Most</option>
        <option value="baths-desc">Baths: Most</option>
      </select>
    </form>
  )
}

