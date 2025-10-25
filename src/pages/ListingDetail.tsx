import React from 'react'
import { useParams } from 'react-router-dom'
import { LISTINGS } from '@/data/listings'
import { Gallery } from '@/components/Gallery'
import { SEO, businessJsonLd } from '@/components/SEO'

export default function ListingDetailPage() {
  const { id } = useParams()
  const listing = LISTINGS.find(l => l.id === id)
  if (!listing) {
    return (
      <main className="container my-10">
        <SEO title="Listing Not Found" />
        <p>Listing not found.</p>
      </main>
    )
  }
  return (
    <main className="container my-8">
      <SEO title={listing.title} description={`${listing.beds} bd • ${listing.baths} ba • ${listing.area} sqft`} jsonLd={businessJsonLd()} />
      <h1 className="text-3xl font-heading">{listing.title}</h1>
      <p className="mt-1 text-primary/70">{listing.address}, {listing.city} {listing.zip}</p>
      <div className="mt-6 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Gallery images={listing.images} />
          <div className="mt-6">
            <h2 className="font-heading text-xl">Overview</h2>
            <div className="mt-2 flex gap-6 text-sm text-primary/80">
              <span><strong>{listing.beds}</strong> bd</span>
              <span><strong>{listing.baths}</strong> ba</span>
              <span><strong>{listing.area.toLocaleString()}</strong> sqft</span>
              <span className="font-semibold text-primary">${listing.price.toLocaleString()}</span>
            </div>
            <p className="mt-4 text-primary/80">{listing.description}</p>
          </div>
        </div>
        <aside>
          <div className="card p-4">
            <h3 className="font-heading text-lg">Location</h3>
            <div className="mt-2 overflow-hidden rounded">
              <iframe
                title="Map"
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${listing.lat},${listing.lng}&hl=en&z=14&output=embed`}
              />
            </div>
          </div>
          <div className="card p-4 mt-4">
            <h3 className="font-heading text-lg">Ask about this property</h3>
            <form className="mt-3 grid gap-2">
              <input className="rounded border border-black/10 px-3 py-2" placeholder="Name" required />
              <input className="rounded border border-black/10 px-3 py-2" type="email" placeholder="Email" required />
              <input className="rounded border border-black/10 px-3 py-2" type="tel" placeholder="Phone" />
              <textarea className="rounded border border-black/10 px-3 py-2" rows={4} placeholder="Message" defaultValue={`I'm interested in ${listing.title} (${listing.address}). Please contact me.`} />
              <button type="submit" className="btn btn-accent" data-cta="detail-inquiry">Send Inquiry</button>
            </form>
          </div>
        </aside>
      </div>
    </main>
  )
}
