import React from 'react'
import { Listing } from '@/types/listing'
import { Link } from 'react-router-dom'

type Props = {
  listing: Listing
}

export const ListingCard: React.FC<Props> = ({ listing }) => {
  return (
    <article className="card overflow-hidden group" aria-labelledby={`listing-${listing.id}-title`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={listing.images[0]}
          alt={`${listing.title} exterior`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-2 left-2 rounded bg-white/90 px-2 py-1 text-xs font-medium text-primary ring-1 ring-black/5">
          {listing.type}
        </div>
      </div>
      <div className="p-4">
        <h3 id={`listing-${listing.id}-title`} className="font-heading text-lg text-primary">
          {listing.title}
        </h3>
        <p className="mt-1 text-sm text-primary/70">{listing.address}, {listing.city}</p>
        <div className="mt-3 flex items-center justify-between text-sm text-primary/80">
          <div className="flex gap-3">
            <span>{listing.beds} bd</span>
            <span>{listing.baths} ba</span>
            <span>{listing.area.toLocaleString()} sqft</span>
          </div>
          <div className="font-semibold">${listing.price.toLocaleString()}</div>
        </div>
        <div className="mt-4">
          <Link to={`/listing/${listing.id}`} className="btn btn-outline w-full" data-cta="view-details">View Details</Link>
        </div>
      </div>
    </article>
  )
}

