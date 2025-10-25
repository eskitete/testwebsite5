import React, { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useParallax } from '@/hooks/useParallax'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { SITE } from '@/config/site'

type Props = {
  showSearch?: boolean
}

export const HeroBanner: React.FC<Props> = ({ showSearch = true }) => {
  const parallaxRef = useParallax(0.12)
  const reduced = usePrefersReducedMotion()
  const navigate = useNavigate()
  const [cityZip, setCityZip] = useState('')
  const [beds, setBeds] = useState('')
  const [baths, setBaths] = useState('')
  const [price, setPrice] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (cityZip) params.set('q', cityZip)
    if (beds) params.set('beds', beds)
    if (baths) params.set('baths', baths)
    if (price) params.set('max', price)
    navigate(`/listings?${params.toString()}`)
  }

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1592595896616-c37162298629?q=80&w=2000&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'contrast(1.05)',
          transform: reduced ? undefined : undefined,
        }}
      />
      <div className="relative">
        <div className="container min-h-[68vh] md:min-h-[72vh] flex items-center">
          <div className="max-w-2xl py-24">
            <span className="inline-block rounded bg-white/70 backdrop-blur px-3 py-1 text-xs tracking-wide text-primary/80 ring-1 ring-black/5">Trusted Local Experts</span>
            <h1 className="mt-4 text-4xl md:text-5xl font-heading text-primary motion-safe:animate-slideUp">
              Find Your Home with Confidence
            </h1>
            <p className="mt-4 text-primary/80 motion-safe:animate-fadeIn">
              Serving {SITE.city} &amp; Surrounding Areas
            </p>

            {showSearch && (
              <form onSubmit={onSubmit} className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-2 bg-white/85 backdrop-blur p-3 rounded-lg ring-1 ring-black/5" aria-label="Quick search">
                <input aria-label="City or ZIP" className="col-span-2 md:col-span-2 rounded border border-black/10 px-3 py-2 text-sm" placeholder="City or ZIP" value={cityZip} onChange={(e) => setCityZip(e.target.value)} />
                <input aria-label="Beds" className="col-span-1 rounded border border-black/10 px-3 py-2 text-sm" placeholder="Beds" inputMode="numeric" value={beds} onChange={(e) => setBeds(e.target.value)} />
                <input aria-label="Baths" className="col-span-1 rounded border border-black/10 px-3 py-2 text-sm" placeholder="Baths" inputMode="numeric" value={baths} onChange={(e) => setBaths(e.target.value)} />
                <input aria-label="Max Price" className="col-span-1 rounded border border-black/10 px-3 py-2 text-sm" placeholder="Max Price" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} />
                <button className="col-span-2 md:col-span-1 btn btn-accent" type="submit" data-cta="quick-search">Search</button>
              </form>
            )}
          </div>
        </div>
      </div>
      
    </section>
  )
}
